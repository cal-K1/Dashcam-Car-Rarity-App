"""
Trading Card Generation Service
Creates card data structures with rarity badges, stats, and artwork placeholders
"""
import random
from typing import Dict, Any, Optional

class CardGenerator:
    def __init__(self):
        self.rarity_templates = {
            "common": {
                "background_color": "#10B981",  # Green
                "border_color": "#34D399",
                "font_color": "white",
                "rarity_text": "COMMON"
            },
            "rare": {
                "background_color": "#E5E7EB",  # Silver/Grey
                "border_color": "#9CA3AF",
                "font_color": "black",
                "rarity_text": "RARE"
            },
            "epic": {
                "background_color": "#F97316",  # Orange
                "border_color": "#FB923C",
                "font_color": "white",
                "rarity_text": "EPIC"
            },
            "legendary": {
                "background_color": "#3B82F6",  # Blue
                "border_color": "#60A5FA",
                "font_color": "white",
                "rarity_text": "LEGENDARY"
            },
            "mythic": {
                "background_color": "#A855F7",  # Purple
                "border_color": "#C084FC",
                "font_color": "white",
                "rarity_text": "MYTHIC"
            }
        }
    
    def generate_card_data(self, rarity_result: Dict[str, Any], plate_text: str) -> Dict[str, Any]:
        """
        Generate complete trading card data structure
        
        Args:
            rarity_result: Result from rarity calculator
            plate_text: Original plate number
            
        Returns:
            Complete card data structure with all attributes
        """
        tier = rarity_result["tier"].lower() if hasattr(rarity_result["tier"], "lower") else rarity_result["tier"]
        
        # Get rarity-specific styling
        rarity_style = self.rarity_templates.get(tier, self.rarity_templates["common"])
        
        # Generate card ID (unique identifier)
        card_id = f"UKC-{plate_text.upper().replace(' ', '-').replace('Q', '')}-001"
        
        # Generate stats based on vehicle type
        stats = self._generate_vehicle_stats(tier)
        
        # Generate artwork placeholders
        artwork = self._generate_artwork_info(tier, plate_text)
        
        card_data = {
            "card_id": card_id,
            "plate_number": plate_text,
            "tier": tier,
            "score": rarity_result.get("score", 50),
            "rarity_percentage": rarity_result.get("rarity_percentage", 10.0),
            
            # Visual styling
            "background_color": rarity_style["background_color"].lower(),
            "border_color": rarity_style["border_color"].lower(),
            "font_color": rarity_style["font_color"],
            "rarity_badge": {
                "text": rarity_style["rarity_text"],
                "color": rarity_style["border_color"]
            },
            
            # Card stats (game elements)
            "stats": stats,
            
            # Artwork
            "artwork": artwork,
            
            # Metadata
            "created_at": "2024-12-15T00:00:00Z",  # Placeholder timestamp
            "collection_id": self._generate_collection_id(),
            "card_name": f"{tier.title()} Plate #{self._generate_card_number(tier)}"
        }
        
        return card_data
    
    def _generate_vehicle_stats(self, tier: str) -> Dict[str, Any]:
        """Generate vehicle stats based on rarity tier"""
        base_stats = {
            "power": random.randint(50, 90),
            "speed": random.randint(60, 100),
            "durability": random.randint(30, 70),
            "rarity_value": random.randint(5, 100)
        }
        
        if tier in ["common", "rare"]:
            # Common vehicles - balanced stats
            base_stats["power"] = random.randint(40, 60)
            base_stats["durability"] = random.randint(50, 70)
        elif tier == "mythic":
            # Mythic - rare classic cars
            base_stats["speed"] = random.randint(30, 50)
        
        return base_stats
    
    def _generate_artwork_info(self, tier: str, plate_text: str) -> Dict[str, Any]:
        """Generate artwork metadata"""
        return {
            "primary_image": "/images/cards/common.png" if tier == "common" else None,
            "thumbnail": f"/thumbnails/{tier}_{plate_text[:4]}.png",
            "art_style": "photorealistic",
            "border_design": self._get_border_design(tier)
        }
    
    def _generate_collection_id(self) -> str:
        """Generate unique collection identifier"""
        return f"UKCARDCARD-{random.randint(1000, 9999)}"
    
    def _generate_card_number(self, tier: str) -> int:
        """Generate card number based on tier rarity"""
        tiers = {
            "mythic": 1,
            "legendary": 5,
            "epic": 20,
            "rare": 50,
            "common": 99
        }
        return tiers.get(tier.lower(), 50)
    
    def _get_border_design(self, tier: str) -> str:
        """Get border design pattern for card"""
        designs = {
            "mythic": "crimson-ornate",
            "legendary": "blue-gem",
            "epic": "orange-flame",
            "rare": "silver-slim",
            "common": "green-simple"
        }
        return designs.get(tier.lower(), "green-simple")

# Singleton instance
card_generator = CardGenerator()