"""FastAPI backend for UK Vehicle Rarity App - API endpoints for license plate recognition and vehicle data."""
from fastapi import FastAPI, HTTPException, UploadFile, File, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import uvicorn

app = FastAPI(title="UK Vehicle Rarity API", version="1.0.0")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class VehicleData(BaseModel):
    """Vehicle data structure returned by the API."""
    plate_number: str
    vehicle_type: str
    make_model: str
    year: Optional[int]
    rarity_score: float
    card_type: str  # common, uncommon, rare, epic, legendary
    image_url: str


class UploadResponse(BaseModel):
    """Response for file upload."""
    success: bool
    message: str
    vehicle_data: Optional[VehicleData] = None


@app.get("/")
def root():
    """Root endpoint with API info."""
    return {
        "service": "UK Vehicle Rarity App",
        "version": "1.0.0",
        "description": "API for identifying vehicles from dashcam footage and assigning rarity cards"
    }


@app.get("/health")
def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "service": "vehicle-rarity-api"}


@app.post("/upload", response_model=UploadResponse)
async def upload_image(file: UploadFile = File(...)):
    """
    Process uploaded image for vehicle identification.
    Simulated API call - in production, this would use:
    - ANPR (Automatic Number Plate Recognition) service
    - Vehicle database lookup
    """
    if not file:
        raise HTTPException(status_code=400, detail="No file provided")

    if not file.filename or "image" not in file.filename.lower():
        raise HTTPException(status_code=400, detail="Invalid image file")

    # Simulate processing delay
    await _simulate_processing(file)
    
    # Generate deterministic rarity based on filename hash for demo
    import hashlib
    file_hash = hashlib.md5(file.filename.encode()).hexdigest()
    rarity_score = int(file_hash[:8], 16) / 0xFFFFFFFF * 100
    
    card_types = [
        ("common", 75, "Common"),
        ("uncommon", 40, "Uncommon"),
        ("rare", 25, "Rare"),
        ("epic", 12, "Epic"),
        ("legendary", 8, "Legendary")
    ]
    
    card_type = min(card_types, key=lambda x: abs(x[1] - rarity_score))[0]
    rarity_label = next(t[2] for t in card_types if t[0] == card_type)
    
    vehicle_data = VehicleData(
        plate_number="AB12 CDE",  # Would be extracted from image in production
        vehicle_type="Motor Car",
        make_model="BMW M4 Competition",  # Example - would lookup by plate
        year=2023,
        rarity_score=rarity_score,
        card_type=card_type,
        image_url=f"/uploads/{file.filename}"
    )

    return UploadResponse(success=True, message="Vehicle identified successfully!", vehicle_data=vehicle_data)


@app.get("/vehicles/popularity")
def get_popular_vehicles(limit: int = 10):
    """Get popular vehicles for leaderboard (simulated)."""
    popular = [
        {"name": "Ferrari 488", "rarity_score": 2.5},
        {"name": "McLaren 720S", "rarity_score": 3.1},
        {"name": "Porsche 911 GT3", "rarity_score": 2.8},
        {"name": "Audi RS7", "rarity_score": 4.2},
    ]
    return popular[:limit]


async def _simulate_processing(file: UploadFile):
    """Simulate image processing delay."""
    await _process_image_logic(file)


async def _process_image_logic(file: UploadFile):
    """Process uploaded image (placeholder for real ANPR + vehicle detection)."""
    # In production:
    # 1. Use ANPR API to extract plate number
    # 2. Query vehicle registry/database by plate
    # 3. Calculate rarity based on population data
    # 4. Issue appropriate card
    
    pass


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)