# UK Vehicle Card Rarity App

A complete application to:
- Process dashcam footage to detect license plates
- Identify vehicle make/model via free APIs
- Check UK vehicle registry data for population counts
- Calculate rarity scores (1-100 scale)
- Generate trading cards with rarity badges

## Tech Stack
- Python FastAPI backend
- React frontend with card animations
- TensorFlow/PyTorch for license plate detection (optional self-hosted)
- Free APIs: Google Vision, Cloudinary OCR, vehicle data services

## Structure
```
UK_Card_Rarity_App/
├── api/           # FastAPI routes
├── backend/       # Python logic
├── frontend/      # React app
├── config/        # API keys & settings
└── docs/          # API documentation
```
