from fastapi import FastAPI, File, UploadFile, HTTPException, Request, Header
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import sys
import os
import json
from datetime import datetime

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

# Import local models and services
app = FastAPI(title="UK Card Rarity API", description="Complete UK vehicle trading card rarity API with user collections", version="1.1.0")

app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:3000", "https://*.githubpreview.dev"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

from services.ocr_service import detect_plate_from_image, detect_plate_with_tesseract
from services.vehicle_db import vehicle_db
from models.user import user_manager
from models.vehicle_collection import vehicle_collection

class PlateResponse(BaseModel):
    success: bool
    plate_text: str | None
    confidence: float | None
    method: str | None
    error: str | None = None

class AuthResponse(BaseModel):
    success: bool
    token: str | None = None
    username: str | None = None
    message: str | None = None
    error: str | None = None

@app.get("/")
async def root():
    return {"service": "UK Card Rarity API", "version": "1.1.0", "status": "running", "features": ["User Authentication", "File Upload Analysis", "Card Collection System"]}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": __import__('datetime').datetime.now().isoformat()}

# ===================
# AUTHENTICATION ENDPOINTS
# ===================
@app.post("/api/v1/auth/register", response_model=AuthResponse)
async def register(username: str, email: str, password: str):
    """Register a new user account"""
    result = await user_manager.register(username, email, password)
    if result["success"]:
        return AuthResponse(success=True, token=result["token"], username=result["username"], message=result["message"])
    return AuthResponse(success=False, error=result.get("error"))

@app.post("/api/v1/auth/login", response_model=AuthResponse)
async def login(username: str, password: str):
    """Login user and get authentication token"""
    result = await user_manager.login(username, password)
    if result["success"]:
        return AuthResponse(success=True, token=result["token"], username=result["username"], expires=result.get("expires"))
    return AuthResponse(success=False, error=result.get("error"))

@app.post("/api/v1/auth/verify")
async def verify_token(token: str):
    """Verify authentication token"""
    result = await user_manager.verify_token(token)
    if result:
        return {"valid": True, "username": result["username"]}
    return {"valid": False, "error": "Invalid or expired token"}

# ===================
# PLATE DETECTION ENDPOINTS
# ===================
@app.post("/api/v1/plates/detect", response_model=PlateResponse)
async def detect_plate(image: UploadFile = File(...)):
    if not image.filename:
        raise HTTPException(status_code=400, detail="No file provided")
    
    content_type = image.content_type
    if "image" not in content_type.lower():
        raise HTTPException(status_code=415, detail=f"Unsupported media type: {content_type}")
    
    try:
        temp_path = f"/tmp/{image.filename}"
        with open(temp_path, "wb") as buffer:
            content = await image.read()
            buffer.write(content)
        
        result = detect_plate_from_image(temp_path)
        
        if not result["success"]:
            result_tess = detect_plate_with_tesseract(temp_path)
            return PlateResponse(success=result_tess.get("success", False), plate_text=result_tess.get("plate_text"), confidence=result_tess.get("confidence"), method="pytesseract" if result_tess.get("success") else None, error=result_tess.get("error"))
        
        return PlateResponse(success=True, plate_text=result["plate_text"], confidence=result.get("confidence"), method=result.get("method"))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/v1/plates/detect/text")
async def detect_plate_from_text(plate_text: str):
    return PlateResponse(success=True, plate_text=plate_text, confidence=0.85, method="direct_input")

# ===================
# VEHICLE LOOKUP & RARITY ENDPOINTS
# ===================
@app.get("/api/v1/vehicles/{plate}/lookup", response_model=dict)
async def lookup_vehicle(plate: str):
    return await vehicle_db.get_vehicle_info(plate)

@app.post("/api/v1/rarity/check/{plate}", response_model=dict)
async def check_rarity(plate: str):
    try:
        rarity_result = rarity_calculator.calculate_rarity_score(plate)
        return {
            "success": rarity_result["success"],
            "tier": rarity_result.get("tier", "common"),
            "score": rarity_result.get("score", 50),
            "badge_color": rarity_result.get("badge_color", "#10B981"),
            "rarity_percentage": rarity_result.get("rarity_percentage", 10.0),
            "population_estimate": rarity_result.get("population_estimate", 0),
            "region_distribution": rarity_result.get("region_distribution")
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/v1/collection/analyze",
 response_model=dict)
async def analyze_and_collect(
    image: UploadFile = File(...),
    token: str = Header(None)
):
    """
    Complete flow: detect plate -> lookup vehicle -> calculate rarity -> add to collection
    If user authenticated, adds card to their deck. Otherwise just returns analysis.
    """
    if not image.filename:
        raise HTTPException(status_code=400, detail="No file provided")
    
    content_type = image.content_type
    if "image" not in content_type.lower():
        raise HTTPException(status_code=415, detail=f"Unsupported media type: {content_type}")
    
    try:
        temp_path = f"/tmp/{image.filename}"
        with open(temp_path, "wb") as buffer:
            content = await image.read()
            buffer.write(content)
        
        # Step 1: Detect plate
        result = detect_plate_from_image(temp_path)
        if not result["success"]:
            result_tess = detect_plate_with_tesseract(temp_path)
            return {
                "success": False,
                "error": "Plate detection failed",
                "result": result_tess
            }
        
        plate_text = result["plate_text"]
        confidence = result.get("confidence", 0.85)
        
        if not confidence:
            confidence = 0.85
        
        # Step 2: Lookup vehicle info
        vehicle_info = await vehicle_db.get_vehicle_info(plate_text)
        
        if not vehicle_info.get("success"):
            return {
                "success": True,
                "note": "Vehicle not found in database",
                "plate": plate_text,
                "vehicle": vehicle_info
            }
        
        # Step 3: Create vehicle entry with fingerprint
        vehicle_entry = vehicle_collection.create_vehicle_entry(plate_text, vehicle_info)
        
        # Step 4: Calculate rarity using vehicle_collection's method (consistent hashing based on make/model/year)
        rarity_result = vehicle_collection.calculate_rarity_with_fingerprint(plate_text, vehicle_entry.get("fingerprint", ""))
        
        # Step 5: Add to user collection if authenticated
        collected_card = None
        message = ""
        
        if token:
            auth_result = await user_manager.verify_token(token)
            if auth_result and auth_result.get("valid"):
                username = auth_result["username"]
                add_result = vehicle_collection.add_card_to_collection(
                    username, 
                    vehicle_entry, 
                    rarity_result
                )
                collected_card = add_result.get("card_data")
                message = f"{add_result.get('message', ')}")
                
                if add_result.get("success"):
                    return {
                        "success": True,
                        "plate": plate_text,
                        "vehicle": vehicle_info,
                        "rarity": rarity_result,
                        "card": collected_card,
                        "message": message
                    }
                else:
                    return {
                        "success": False,
                        "message": add_result.get("message"),
                        "plate": plate_text,
                        "vehicle": vehicle_info,
                        "rarity": rarity_result
                    }
            else:
                # Token invalid/expired, still process but without collection
                return {
                    "success": True,
                    "note": "Authentication failed",
                    "plate": plate_text,
                    "vehicle": vehicle_info,
                    "rarity": rarity_result
                }
        
        # No token - just analyze (return all data)
        return {
            "success": True,
            "message": "Analysis complete (no authentication - card not added to collection)",
            "plate": plate_text,
            "vehicle": vehicle_info,
            "rarity": rarity_result
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/v1/collection/{username}", response_model=dict)
async def get_user_collection(username: str):
    """Get user's entire collection"""
    return {
        "collection": vehicle_collection.get_collection(username),
        "stats": vehicle_collection.count_collection_stats(username)
    }

@app.get("/api/v1/rarity/tiers")
async def get_rarity_tiers():
    tiers = [
        {"tier": "common", "badge_color": "#10B981", "score_range": "20-50"},
        {"tier": "rare", "badge_color": "#E5E7EB", "score_range": "51-60"},
        {"tier": "epic", "badge_color": "#F97316", "score_range": "61-80"},
        {"tier": "legendary", "badge_color": "#3B82F6", "score_range": "81-90"},
        {"tier": "mythic", "badge_color": "#A855F7", "score_range": "91-100"}
    ]
    return {"tiers": tiers}

@app.get("/api/v1/health/services")
async def check_services():
    return {"services": [
        {"name": "OCR Detection", "status": "available"},
        {"name": "Vehicle Lookup", "status": "available"},
        {"name": "Rarity Calculator", "status": "available"},
        {"name": "Card Generator", "status": "available"},
        {"name": "User Authentication", "status": "available"},
        {"name": "Collection System", "status": "available"}
    ]}

@app.middleware("http")
async def log_requests(request: Request, call_next):
    response = await call_next(request)
    return response
