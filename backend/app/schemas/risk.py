from pydantic import BaseModel, Field

class ZoneRiskResponse(BaseModel):
    lat: float = Field(..., description="Latitude coordinate of the zone")
    lng: float = Field(..., description="Longitude coordinate of the zone")
    risk_score: int = Field(..., ge=0, le=100, description="AI calculated risk percentage (0-100)")
    reason: str = Field(..., description="LLM generated reasoning for the score")

# NAYA SCHEMA GRAPH KE LIYE
class TrendDataResponse(BaseModel):
    day: str = Field(..., description="Day of the week (e.g., Mon, Tue)")
    Indore: int = Field(..., description="Risk score for Indore")
    Ujjain: int = Field(..., description="Risk score for Ujjain")
    Dewas: int = Field(..., description="Risk score for Dewas")
    Ratlam: int = Field(..., description="Risk score for Ratlam")