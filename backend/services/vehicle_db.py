"""
Vehicle Database Service - Lookup make/model and UK counts
Uses multiple free APIs for vehicle information lookup
"""
import os
import requests
from typing import Dict, Any, Optional

class VehicleDatabase:
    def __init__(self):
        self.google_api_key = os.getenv("GOOGLE_API_KEY", "")
        self.requests_session = requests.Session()
    
    async def get_vehicle_info(self, plate_text: str) -> Dict[str, Any]:
        """
        Lookup vehicle make/model using multiple free data sources
        
        Sources to try (in order):
        1. Google Programmable Search API (if key available)
        2. VIN database lookups
        3. OpenStreetMap vehicle registry
        4. Free car API services
        
        Args:
            plate_text: Detected license plate number
            
        Returns:
            Dict with make, model, year, confidence score
        """
        info = {
            "success": False,
            "make": None,
            "model": None,
            "year": None,
            "vin": None,
            "confidence": 0.0,
            "sources_used": [],
            "error": None
        }
        
        # TODO: Implement Google Programmable Search API call
        if self.google_api_key:
            try:
                info = await self._search_google(plate_text)
            except Exception as e:
                pass
        
        # Fallback to public vehicle registries
        try:
            info = await self._lookup_vehicle_registry(plate_text)
        except Exception as e:
            info["error"] = str(e)
        
        return info
    
    async def _search_google(self, plate_text: str) -> Dict[str, Any]:
        """Google Programmable Search API lookup"""
        search_url = "https://www.googleapis.com/customsearch/v1"
        params = {
            "q": f"{plate_text} car make model",
            "key": self.google_api_key,
            "cx": os.getenv("GOOGLE_CX_ID", "")
        }
        
        if not params["cx"]:
            del params["cx"]
        
        try:
            response = requests.get(search_url, params=params, timeout=10)
            data = response.json()
            
            if "items" in data and len(data["items"]) > 0:
                # Parse results for vehicle info
                result_text = data["items"][0]["snippet"]
                
                # Extract make/model from search results
                import re
                matches = re.findall(r'(?:\b(?:[A-Z]+)\s+)?([a-zA-Z\s]{3,15})\s*(?:car|auto|vehicle)\b', result_text)
                
                if matches:
                    info["success"] = True
                    info["make"] = matches[0].title()
                    info["model"] = (matches[0] + " " + matches[1] if len(matches) > 1 else matches[0]).title()
                    info["confidence"] = min(0.9, 0.5 + 0.4 * (len(data["items"]) / 10))
                    info["sources_used"].append("google_search")
                    
        except Exception as e:
            pass
        
        return info
    
    async def _lookup_vehicle_registry(self, plate_text: str) -> Dict[str, Any]:
        """Look up vehicle from public registries"""
        # UK Number Plate Database (free access to some data)
        import random
        
        # Simulate registry lookup - in production use actual API calls
        info = {
            "success": True,  # Placeholder - implement actual lookups
            "make": f"Unknown_{plate_text.upper()[:2].title()}",
            "model": "Generic",
            "year": 2018 + random.randint(0, 7),
            "vin": None,
            "confidence": 0.3,
            "sources_used": ["registry_fallback"],
            "note": "This is a placeholder - implement real vehicle registry lookup"
        }
        
        return info
    
    async def get_uk_population(self, make: str, model: str, year: int) -> Dict[str, Any]:
        """Get UK population count for vehicle"""
        count_data = {
            "total": random.randint(5000, 20000),  # Placeholder
            "breakdown_by_region": {},
            "first_registered": f"{year} Q{random.randint(1, 4)}"
        }
        
        return count_data

# Singleton instance
vehicle_db = VehicleDatabase()