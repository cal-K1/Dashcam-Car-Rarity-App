from pydantic import BaseModel, Field
from typing import Optional
from enum import Enum

class RarityTier(str, Enum):
    COMMON = "common"
    RARE = "rare"
    EPIC = "epic"
    LEGENDARY = "legendary"
    MYTHIC = "mythic"

class UKVehicleCount(BaseModel):
    total_in_uk: int
    breakdown_by_region: dict
    first_registered: Optional[str]

class RarityScore(BaseModel):
    tier: RarityTier
    score: int
    badge_color: str
    rarity_percentage: float

class CardGenerationResponse(BaseModel):
    success: bool
    rarity_score: Optional[RarityScore]
    uk_count: Optional[UKVehicleCount]
    card_data: dict

async def check_vehicle_rarity(plate_text: str) -> CardGenerationResponse:
    """
    Check UK vehicle registry for population data
    Calculate rarity score (1-100)
    Return card generation data
    
    Free APIs used:
    - UK Vehicle Registration Database
    - OpenStreetMap location data
    - Google Knowledge Graph for make/model stats
    """
    return CardGenerationResponse(
        success=False,
        rarity_score=None,
        uk_count=None,
        card_data=None
    )

@app.post("/api/v1/rarity/check/{plate}", response_model=CardGenerationResponse)
async def check_rarity_endpoint(plate: str):
    return await check_vehicle_rarity(plate)