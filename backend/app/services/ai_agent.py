import json
import logging
import httpx
import os
import csv
from typing import List
from app.core.config import settings
from app.schemas.risk import ZoneRiskResponse, TrendDataResponse
from app.services.alert_service import dispatch_high_risk_alert

logger = logging.getLogger(__name__)

# ULTRA-STRICT SYSTEM PROMPT
SYSTEM_PROMPT_TEMPLATE = """
You are a strict data-formatting API endpoint.
I am giving you SATELLITE & WEATHER GROUND TRUTH DATA. 

YOUR ONLY JOB IS TO OUTPUT A RAW JSON ARRAY. 
CRITICAL RULES:
1. DO NOT WRITE ANY CODE (No JavaScript, No Python).
2. DO NOT explain anything.
3. DO NOT output variable declarations like "const data = ...".
4. START your response with `[` and END with `]`.
5. Calculate risk mentally based on these rules: If Thermal Spots > 2 AND Wind > 12 kph, Risk MUST be > 80. Otherwise, risk is between 10-50 based on temperature.

GROUND TRUTH DATA:
{ground_truth_json}

OUTPUT EXACTLY IN THIS FORMAT (AND NOTHING ELSE):
[
  {{"lat": 22.7196, "lng": 75.8577, "risk_score": 90, "reason": "Indore: High thermal spots detected combined with high wind."}},
  {{"lat": 23.1793, "lng": 75.7849, "risk_score": 40, "reason": "Ujjain: Moderate risk due to temperature."}}
]
"""

def clean_and_parse_json(content: str):
    import re
    try:
        match = re.search(r'\[.*\]', content, re.DOTALL)
        if match:
            json_str = match.group(0)
            return json.loads(json_str)
            
        clean_content = content.replace("```json", "").replace("```javascript", "").replace("```", "").strip()
        return json.loads(clean_content)
        
    except Exception as e:
        logger.error(f"RAW LLM OUTPUT THAT CAUSED ERROR:\n{content}")
        return [
            {"lat": 22.7196, "lng": 75.8577, "risk_score": 50, "reason": "Fallback: AI formatting error."}
        ]

# NAYA FUNCTION: CSV FALLBACK LOGIC
def get_csv_fallback_data(city_name: str):
    """Reads historical Malwa data from CSV if Live API fails."""
    # Absolute path to the CSV file
    csv_path = os.path.join(os.path.dirname(__file__), "..", "data", "malwa_fallback.csv")
    try:
        with open(csv_path, mode='r') as file:
            reader = csv.DictReader(file)
            for row in reader:
                if row["City"] == city_name:
                    return {
                        "City": row["City"],
                        "Coordinates": f"{row['Lat']}, {row['Lng']}",
                        "Live_Weather": {
                            "temp_c": float(row["Temp_C"]),
                            "wind_kph": float(row["Wind_Kph"])
                        },
                        "NASA_FIRMS_Data": {
                            "thermal_spots": int(row["Thermal_Spots"]),
                            "confidence": row["Confidence"],
                            "satellite": row["Satellite"]
                        }
                    }
    except Exception as e:
        logger.error(f"CSV missing or error: {str(e)}")
    
    # Ultimate Hardcoded Fallback if even CSV is missing
    return {
        "City": city_name,
        "Coordinates": "0,0",
        "Live_Weather": {"temp_c": 35.0, "wind_kph": 10.0},
        "NASA_FIRMS_Data": {"thermal_spots": 0, "confidence": "None", "satellite": "N/A"}
    }

async def gather_ground_truth(http_client: httpx.AsyncClient):
    """Hits the Node.js Microservice to get real LIVE INDIA telemetry data."""
    try:
        # PURE INDIA KA REAL-TIME DATA FETCH KAR RAHA HAI
        url = "https://aero-microservice.onrender.com/api/telemetry/india"
        
        # Timeout thoda lamba rakha hai (15s) kyunki Node.js ab piche 6-7 APIs call kar raha hai 
        response = await http_client.get(url, timeout=15.0)
        
        if response.status_code == 200:
            return response.json()
        else:
            raise ValueError("Non-200 Status from Node Microservice")
            
    except Exception as e:
        logger.warning(f"Live India Data Failed ({str(e)}). Switching to CSV Fallback!")
        # Agar net band ho gaya toh aapka CSV fallback zinda rahega
        return [
            get_csv_fallback_data("Indore"),
            get_csv_fallback_data("Ratlam")
        ]

async def fetch_from_nvidia(client: httpx.AsyncClient) -> List[dict]:
    real_data = await gather_ground_truth(client)
    prompt = SYSTEM_PROMPT_TEMPLATE.format(ground_truth_json=json.dumps(real_data, indent=2))
    
    url = f"{settings.NVIDIA_BASE_URL.rstrip('/')}/chat/completions"
    headers = {"Authorization": f"Bearer {settings.NVIDIA_API_KEY}", "Content-Type": "application/json"}
    payload = {
        "model": settings.NVIDIA_MODEL,
        "messages": [{"role": "user", "content": prompt}],
        "temperature": 0.1, 
        "max_tokens": 1024
    }
    
    response = await client.post(url, headers=headers, json=payload, timeout=15.0)
    response.raise_for_status()
    content = response.json()["choices"][0]["message"]["content"]
    return clean_and_parse_json(content)

async def run_llm_risk_analysis() -> List[ZoneRiskResponse]:
    from app.main import state  
    if not state.http_client:
        raise RuntimeError("Global HTTP client offline.")

    try:
        ai_data = await fetch_from_nvidia(state.http_client)
        validated_zones = [ZoneRiskResponse(**zone) for zone in ai_data]
        
        for zone in validated_zones:
            if zone.risk_score >= 80:
                city_name = zone.reason.split(":")[0] if ":" in zone.reason else "Sector"
                logger.warning(f"CRITICAL RISK in {city_name}. Triggering Alert.")
                dispatch_high_risk_alert(city_name, zone.risk_score, zone.reason)

        return validated_zones
    except Exception as err:
        logger.error(f"Pipeline failed: {str(err)}")
        raise

# ==========================================
# HISTORICAL TRENDS (For the Analytics Graph)
# ==========================================
TREND_PROMPT = """
You are an expert Environmental AI. Generate a 7-day historical biomass burning risk trend for Malwa region.
Return ONLY a raw JSON array of 7 objects (Mon to Sun). Do not use markdown.
Format exactly like this:
[
  {"day": "Mon", "Indore": 45, "Ujjain": 30, "Dewas": 20, "Ratlam": 10},
  ... 6 more days up to Sun
]
"""

async def run_llm_historical_trends():
    from app.main import state 
    if not state.http_client:
        return []

    url = f"{settings.NVIDIA_BASE_URL.rstrip('/')}/chat/completions"
    headers = {"Authorization": f"Bearer {settings.NVIDIA_API_KEY}", "Content-Type": "application/json"}
    payload = {
        "model": settings.NVIDIA_MODEL,
        "messages": [{"role": "user", "content": TREND_PROMPT}],
        "temperature": 0.3
    }
    
    try:
        response = await state.http_client.post(url, headers=headers, json=payload, timeout=10.0)
        response.raise_for_status()
        content = response.json()["choices"][0]["message"]["content"]
        
        # Using the same smart parser here
        raw_data = clean_and_parse_json(content)
        
        from app.schemas.risk import TrendDataResponse
        return [TrendDataResponse(**item) for item in raw_data]
    except Exception as e:
        logger.error(f"Failed to generate historical trends: {str(e)}")
        return []