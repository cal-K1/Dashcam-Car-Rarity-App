"""Vehicle rarity data models."""

from pydantic import BaseModel, Field


class RarityTier(BaseModel):
    """Vehicle rarity tier definition."""
    name: str = Field(description="Rarity tier name")
    score_threshold: float = Field(description="Minimum rarity score for this tier")
    color: str = Field(description="Display color for the tier")
    description: str = Field(description="Tier description")


class VehicleRarity(BaseModel):
    """Vehicle rarity calculation model."""
    vehicle_type: str = Field(..., description="Type of vehicle")
    make_model: str = Field(..., description="Make and model")
    year: int = Field(..., description="Model year")
    plate_number: str = Field(..., description="License plate number")
    
    def calculate_rarity(self) -> RarityTier:
        """Calculate rarity based on vehicle data."""
        # Production would query a database for real population stats
        # Here we use a scoring system
        
        score_map = {
            "Ferrari": (2.5, "legendary", "#F4D03F"),  # Gold
            "McLaren": (3.0, "epic", "#E74C3C"),  # Red
            "Porsche": (2.8, "rare", "#9B59B6"),  # Purple
            "Audi RS": (4.0, "uncommon", "#3498DB"),  # Blue
            "BMW M": (3.5, "epic", "#E74C3C"),  # Red
            "Mercedes AMG": (3.2, "epic", "#E74C3C"),  # Red
            "Lamborghini": (2.8, "rare", "#9B59B6"),  # Purple
        }
        
        brand = make_model.split()[0] if make_model in score_map else "common"
        
        if brand in score_map:
            threshold, tier, color = score_map[brand]
        elif year >= 2024:  # Newer cars are rarer
            threshold = 25
            tier = "uncommon"
            color = "#3498DB"
        else:
            threshold = 60  # Common vehicles
            tier = "common"
            color = "#BDC3C7"
        
        return RarityTier(
            name=f"{tier.upper()}",
            score_threshold=threshold,
            color=color,
            description=self._get_tier_description(tier)
        )
    
    def _get_tier_description(self, tier: str) -> str:
        """Get description for rarity tier."""
        descriptions = {
            "common": "Very common on UK roads",
            "uncommon": "Somewhat rare but still frequently seen",
            "rare": "Notable sighting - well beyond your average car!",
            "epic": "Exceptional find - you've got yourself a gem!",
            "legendary": "Extremely rare! A true masterpiece on wheels!"
        }
        return descriptions.get(tier, "Unknown tier")


# Define rarity tiers
RARITY_TIERS: list[RarityTier] = [
    RarityTier(name="LEGENDARY", score_threshold=2.0, color="#F4D03F", description="Extremely rare!"),
    RarityTier(name="EPIC", score_threshold=15.0, color="#E74C3C", description="Very rare sighting"),
    RarityTier(name="RARE", score_threshold=30.0, color="#9B59B6", description="Notable and uncommon"),
    RarityTier(name="UNCOMMON", score_threshold=40.0, color="#3498DB", description="Somewhat rare"),
    RarityTier(name="COMMON", score_threshold=60.0, color="#BDC3C7", description="Frequently seen"),
]