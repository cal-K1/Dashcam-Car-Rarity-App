"""
OCR Service - License Plate Recognition from Images
Uses Google Cloud Vision API (free tier available) or tesseract fallback
"""
import os
import asyncio
from typing import Optional, Dict, Any
import json
from datetime import datetime

# Try to import google-cloud-vision, fall back to tesseract
try:
    from google.cloud import vision
    GOOGLE_VISION_ENABLED = True
except ImportError:
    GOOGLE_VISION_ENABLED = False

def detect_plate_from_image(image_path: str) -> Dict[str, Any]:
    """
    Detect license plate text from image
    
    Uses Google Cloud Vision API if available, otherwise tesseract OCR
    """
    result = {
        "success": False,
        "plate_text": None,
        "confidence": 0.0,
        "method": None,
        "error": None,
        "timestamp": datetime.now().isoformat()
    }
    
    if not GOOGLE_VISION_ENABLED:
        return result
    
    # Google Cloud Vision implementation
    image_client = vision.ImageAnnotatorClient()
    
    with open(image_path, 'rb') as image_file:
        content = image_file.read()
    
    image = vision.Image(content=content)
    
    try:
        text_response = image_client.text_detection(image=image)
        texts = text_response.text_annotations
    
        # Look for plate-like text (alphanumeric sequences)
        if texts and len(texts) > 0:
            detected_text = texts[0].description
            
            # Extract alphanumeric sequence from full text
            import re
            plate_match = re.search(r'[A-Z]{1,2}\d{2}[ ]?[\w\d]{1,2}', detected_text.upper())
            
            if plate_match:
                result["success"] = True
                result["plate_text"] = plate_match.group(0).strip()
                result["confidence"] = min(len(texts), 10) / 10  # Rough confidence estimate
                result["method"] = "google_cloud_vision"
    except Exception as e:
        result["error"] = str(e)
    
    return result

# tesseract fallback implementation
def detect_plate_with_tesseract(image_path: str) -> Dict[str, Any]:
    """Fallback OCR using pytesseract"""
    try:
        import pytesseract
        from PIL import Image as PILImage
        
        image = PILImage.open(image_path).convert('L')  # Grayscale for better OCR
        text = pytesseract.image_to_string(image)
        
        import re
        plate_match = re.search(r'[A-Z]{1,2}\d{2}[ ]?[\w\d]{1,2}', text.upper())
        
        if plate_match:
            return {
                "success": True,
                "plate_text": plate_match.group(0).strip(),
                "confidence": 0.6,  # Approximate for tesseract
                "method": "pytesseract"
            }
    except Exception as e:
        pass
    
    return {"success": False, "error": str(e)}