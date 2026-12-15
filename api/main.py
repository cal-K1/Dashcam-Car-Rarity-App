from fastapi import FastAPI, File, UploadFile, HTTPException, Request
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import sys
import os

# Add backend to path for imports
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

app = FastAPI(title="UK Card Rarity API", description="Complete UK vehicle trading card rarity API", version="1.0.0")

app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:3000", "https://*.githubpreview.dev"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

from services.ocr_service import detect_plate_from_image, detect_plate_with_tesseract
from services.vehicle_db import vehicle_db
from services.rarity_calculator import rarity_calculator, RarityTier
from services.card_generator import card_generator

class PlateResponse(BaseModel):
    success: bool
    plate_text: str | None
    confidence: float | None
    method: str | None
    error: str | None = None

@app.get("/")
async def root():
    return {"service": "UK Card Rarity API", "version": "1.0.0", "status": "running"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": __import__('datetime').datetime.now().isoformat()}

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

@app.post("/api/v1/cards/generate/{plate}", response_model=dict)
async def generate_card(plate: str):
    try:
        rarity_result = rarity_calculator.calculate_rarity_score(plate)
        card_data = card_generator.generate_card_data(rarity_result, plate)
        return card_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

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
        {"name": "Card Generator", "status": "available"}
    ]}

@app.middleware("http")
async def log_requests(request: Request, call_next):
    response = await call_next(request)
    return response
