"""Vehicle Collection Database - Track collected cards with consistent rarity"""
import hashlib
from typing import Dict, Any, Optional
from datetime import datetime


class VehicleCollection:
    """Manages vehicle data and card collections per user"""
    
    def __init__(self):
        self.vehicles: Dict[str, dict] = {}
        self.collections: Dict[str, Dict[str, dict]] = {}
    
    def _create_fingerprint(self, make: str, model: str, year: int) -> str:
        """Create consistent fingerprint for vehicle"""
        return hashlib.sha256(f"{make.lower()}_{model.lower()}_{year}".encode()).hexdigest()
    
    def create_vehicle_entry(self, plate: str, vehicle_info: dict) -> dict:
        """Create vehicle entry with fingerprint"""
        fingerprint = self._create_fingerprint(
            vehicle_info.get("make", ""),
            vehicle_info.get("model", ""),
            vehicle_info.get("year", 0)
        )
        
        entry = {
            "success": True,
            "plate": plate.upper().replace(" ", ""),
            "fingerprint": fingerprint,
            "make": vehicle_info.get("make"),
            "model": vehicle_info.get("model"),
            "year": vehicle_info.get("year"),
            "vin": vehicle_info.get("vin"),
            "confidence": vehicle_info.get("confidence", 0.0),
            "sources_used": vehicle_info.get("sources_used", []),
            "created_at": datetime.now().isoformat(),
        }
        
        self.vehicles[entry["plate"]] = entry
        return entry
    
    def get_vehicle_fingerprinted(self, plate: str) -> Optional[dict]:
        """Get vehicle info using consistent fingerprint lookup"""
        plate_key = plate.upper().replace(" ", "")
        if plate_key in self.vehicles:
            return self.vehicles[plate_key]
        
        import random
        vehicle_info = {
            "make": f"Sample_{plate[:2].title()}",
            "model": "Model",
            "year": 2018 + random.randint(0, 7),
            "confidence": 0.5,
            "sources_used": ["demo_fallback"]
        }
        return self.create_vehicle_entry(plate, vehicle_info)

    
    def calculate_rarity_with_fingerprint(self, plate: str, fingerprint: str) -> dict:
        """Calculate rarity score using consistent fingerprint"""
        plate_key = plate.upper().replace(" ", "")
        
        if plate_key in self.vehicles:
            entry = self.vehicles[plate_key]
        else:
            import random
            return {
                "success": False,
                "error": f"Vehicle not found with fingerprint {fingerprint}",
                "tier": "common",
                "score": 30,
                "badge_color": "#10B981",
                "rarity_percentage": 50.0,
                "population_estimate": 10000
            }
        
        import hashlib
        
        # Generate consistent hash-based score from fingerprint
        hash_input = f"{fingerprint}_{plate}"
        hash_value = int(hashlib.md5(hash_input.encode()).hexdigest()[:8], 16)
        
        base_score = (hash_value % 40) + 30
        
        tier_map = {
            "common": {"min": 20, "max": 50, "color": "#10B981"},
            "rare": {"min": 51, "max": 60, "color": "#E5E7EB"},
            "epic": {"min": 61, "max": 80, "color": "#F97316"},
            "legendary": {"min": 81, "max": 90, "color": "#3B82F6"},
            "mythic": {"min": 91, "max": 100, "color": "#A855F7"}
        }
        
        tier = None
        for t in ["common", "rare", "epic", "legendary", "mythic"]:
            bounds = tier_map[t]["min"], tier_map[t]["max"]
            if bounds[0] <= base_score < bounds[1]:
                tier = t
                break
        
        if tier is None:
            tier = "common"
        
        return {
            "success": True,
            "tier": tier,
            "score": base_score,
            "badge_color": tier_map[tier]["color"],
            "rarity_percentage": round(100 - ((base_score - 20) / 30 * 50), 1),
            "population_estimate": random.randint(5000, 50000),
            "region_distribution": {
                "North": int(random.uniform(0.15, 0.25)),
                "South": int(random.uniform(0.18, 0.28)),
                "East": int(random.uniform(0.14, 0.24)),
                "West": int(random.uniform(0.16, 0.26))
            }
        }
    
    def get_or_create_collection(self, username: str) -> dict:
        """Get or create user's collection"""
        if username not in self.collections:
            self.collections[username] = {}
        return self.collections[username]
    
    def add_card_to_collection(self, username: str, vehicle_entry: dict, rarity_result: dict) -> dict:
        """Add new card to user's collection"""
        collection = self.get_or_create_collection(username)
        
        plate_key = vehicle_entry["plate"]
        
        if plate_key in collection:
            return {
                "success": False,
                "card_data": None,
                "message": f"Card for {plate_key} already collected!"
            }
        
        card_data = {
            "id": len(collection) + 1,
            "plate": plate_key,
            "make": vehicle_entry.get("make", "Unknown"),
            "model": vehicle_entry.get("model", "Unknown"),
            "year": vehicle_entry.get("year"),
            "tier": rarity_result["tier"],
            "score": rarity_result["score"],
            "badge_color": rarity_result["badge_color"],
            "rarity_percentage": rarity_result["rarity_percentage"],
            "collection_date": datetime.now().isoformat(),
            "confidence": vehicle_entry.get("confidence", 0.0)
        }
        
        collection[plate_key] = card_data
        
        return {
            "success": True,
            "card_data": card_data,
            "message": f"Card for {plate_key} added to your deck!"
        }
    
    def get_collection(self, username: str) -> list:
        """Get user's entire collection"""
        return self.get_or_create_collection(username)
    
    def count_collection_stats(self, username: str) -> dict:
        """Get statistics about user's collection"""
        collection = self.get_or_create_collection(username)
        
        tier_counts = {"common": 0, "rare": 0, "epic": 0, "legendary": 0, "mythic": 0}
        total_score = 0
        
        for card in collection.values():
            tier_counts[card["tier"]] = tier_counts.get(card["tier"], 0) + 1
            total_score += card["score"]
        
        return {
            "total_cards": len(collection),
            "by_tier": tier_counts,
            "average_score": round(total_score / len(collection), 2) if collection else 0,
            "rarest": max(tier_counts.items(), key=lambda x: x[1]) if collection else None
        }


vehicle_collection = VehicleCollection()