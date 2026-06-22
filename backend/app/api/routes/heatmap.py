from fastapi import APIRouter, HTTPException
from typing import List
import logging
from app.schemas.risk import ZoneRiskResponse, TrendDataResponse
from app.services.ai_agent import run_llm_risk_analysis, run_llm_historical_trends

logger = logging.getLogger(__name__)
router = APIRouter()

@router.get("/get-risk-map", response_model=List[ZoneRiskResponse])
async def get_risk_map():
    try:
        data = await run_llm_risk_analysis()
        return data
    except Exception as e:
        logger.critical(f"Unhandled Server Error: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal Server Error")

# NAYA ROUTE GRAPH KE LIYE
@router.get("/get-historical-trends", response_model=List[TrendDataResponse])
async def get_historical_trends():
    try:
        data = await run_llm_historical_trends()
        return data
    except Exception as e:
        logger.error(f"Error fetching trends: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch trend data")