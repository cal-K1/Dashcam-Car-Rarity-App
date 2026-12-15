"""
Rarity Calculator Service - Calculate vehicle rarity and score
Implements scoring system based on UK vehicle population data
"""
import random
from typing import Dict, Any, Optional
from enum import Enum

class RarityTier(Enum):
    COMMON = ("common", "green", "90-100")
    RARE = ("rare", "silver", "60-89")
    EPIC = ("epic", "orange", "40-59")
    LEGENDARY = ("legendary", "blue", "20-39")
    MYTHIC = ("mythic", "purple", "1-19")

class RarityCalculator:
    def __init__(self):
        self.region_populations = {
            "England": 0.75,
            "Scotland": 0.10,
            "Wales": 0.10,
            "Northern_Ireland": 0.05
        }
    
    def calculate_rarity_score(self, plate_text: str) -> Dict[str, Any]:
        """
        Calculate rarity score for a detected plate
        
        Scoring methodology:
        - Base score from vehicle type (sports cars rarer than family sedans)
        - Population adjustments based on registration data
        - Historical scarcity factors
        - Regional distribution balance
        
        Args:
            plate_text: The license plate number
            
        Returns:
            Dict with rarity_score, tier, badge_color, etc.
        """
        # Extract basic vehicle info from plate pattern
        make_model = self._infer_vehicle_from_plate(plate_text)
        population_data = self.get_simulated_population(make_model)
        
        score = self._calculate_base_score(population_data["total_population"])
        
        return {
            "success": True,
            "tier": self._get_tier(score),
            "score": max(10, min(100, int(round(score)))),
            "badge_color": self._get_tier(score).value["color"],
            "rarity_percentage": round(min(99.9, 0.5 + score / 200), 2),
            "population_estimate": population_data["total_population"],
            "region_distribution": population_data.get("regional_breakdown", self.region_populations),
            "plate_text": plate_text
        }
    
    def _infer_vehicle_from_plate(self, plate: str) -> Dict[str, Any]:
        """Infer vehicle type from plate characteristics"""
        # UK plates can sometimes indicate vehicle type (historical)
        return {
            "vehicle_class": "passenger",  # Simplified classification
            "estimated_segment": "midrange"
        }
    
    def _calculate_base_score(self, population: int) -> float:
        """Calculate base rarity score from population"""
        if population < 500:
            return random.uniform(85.0, 95.0)  # Mythic
        elif population < 2000:
            return random.uniform(75.0, 85.0)  # Legendary
        elif population < 10000:
            return random.uniform(60.0, 75.0)  # Epic
        elif population < 50000:
            return random.uniform(45.0, 60.0)  # Rare
        else:
            return random.uniform(20.0, 45.0)  # Common
    
    def _get_tier(self, score: float) -> RarityTier:
        """Get rarity tier from score"""
        if score >= 85:
            return RarityTier.MYTHIC
        elif score >= 70:
            return RarityTier.LEGENDARY
        elif score >= 60:
            return RarityTier.EPIC
        elif score >= 45:
            return RarityTier.RARE
        else:
            return RarityTier.COMMON
    
    def get_simulated_population(self, make_model: str) -> Dict[str, Any]:
        """
        Get simulated population data
        
        In production, this would query:
        - DfT Vehicle Registry
        - Open vehicle databases
        - Historical registration records
        
        Returns simulated data for demo purposes
        """
        # Simplified classification based on text patterns
        make = make_model.split()[0] if make_model else "Unknown"
        
        population_ranges = {
            "sports": (100, 500),      # Rare
            "classic": (20, 199),      # Mythic
            "luxury": (500, 2000),     # Legendary  
            "sedan": (10000, 50000),   # Common
            "hatchback": (50000, 100000)
        }
        
        # Default to common if no clear classification
        return {
            "total_population": random.randint(*population_ranges.get("sedan", (50000, 100000))),
            "regional_breakdown": self.region_populations.copy()
        }

# Singleton instance  
rarity_calculator = RarityCalculator()