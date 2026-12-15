# 🚗 UK Vehicle Card Rarity App

A complete application to process dashcam footage, detect license plates, identify vehicle make/model, check UK registry data, and generate trading cards with rarity ratings!

## ✨ Features

- 🎬 **Dashcam Footage Processing** - Upload video/images with license plate detection
- 🔍 **License Plate Recognition** - Extract text from vehicle plates using free APIs
- 🚙 **Vehicle Make/Model Lookup** - Identify car details via free vehicle APIs
- 🇬🇧 **UK Vehicle Database** - Check population counts and rarity data
- 💎 **Rarity Scoring System** - 1-100 scale (Common → Legendary)
- 🃏 **Trading Card Generation** - Beautiful cards with rarity badges, stats, and artwork

## 🛠️ Tech Stack

```yaml
Backend: 
  - FastAPI (Python 3.11+)
  - TensorFlow/PyTorch (for plate detection)
  - OpenCV for image processing
  
Frontend:
  - React 18 + TypeScript
  - Tailwind CSS
  - Framer Motion animations

Libraries:
  - google-cloud-vision (OCR)
  - pytesseract
  - aiohttp
  - jinja2

Free APIs Used:
  - Google Cloud Vision API (gcp-free-tier)
  - Vehicle data services
  - OpenStreetMap data
```

## 📁 Project Structure

```
UK_Card_Rarity_App/
├── api/               # FastAPI routes and middleware
│   ├── main.py       # Main app router
│   ├── routes/
│   │   ├── plate.py  # License plate detection
│   │   ├── vehicle.py # Vehicle make/model API
│   │   └── rarity.py # Rarity calculation
│   └── middlewares.py
├── backend/           # Pure Python logic
│   ├── services/
│   │   ├── ocr_service.py
│   │   ├── vehicle_db.py
│   │   └── rarity_calculator.py
│   └── models.py     # Pydantic models
├── frontend/          # React application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
├── config/            # Configuration files
│   └── settings.py
├── docs/              # API documentation
│   └── openapi.yaml
├── docker/            # Docker configuration
│   ├── Dockerfile
│   └── docker-compose.yml
├── scripts/           # Utility scripts
│   └── setup.sh
├── tests/             # Unit and integration tests
├── .gitignore
├── README.md
├── requirements.txt
├── package.json
└── Makefile
```

## 🚀 Quick Start

### Prerequisites
- Python 3.11+
- Node.js 18+
- Google Cloud account (for free tier Vision API)
- GitHub account (cal-k1)

### Installation

```bash
# Clone repository
git clone https://github.com/cal-k1/UK_Card_Rarity_App.git
cd UK_Card_Rarity_App

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install Python dependencies
pip install -r requirements.txt

# Setup React frontend
npm run frontend:install

# Run development server
make dev  # or manually start api + frontend
```

### API Usage

```bash
# Get the API running
cd api && uvicorn main:app --reload --port 8000

# Test endpoint
curl http://localhost:8000/docs
```

## 📊 Rarity Scale

| Score | Rarity     | Badge Color | Description          |
|-------|------------|-------------|----------------------|
| 90-100 | Mythic    | 🟣 Purple   | Extremely rare (<50 in UK) |
| 80-89  | Legendary | 🔵 Blue     | Very rare (<200 in UK)      |
| 70-79  | Epic      | 🟠 Orange   | Rare (<1000 in UK)          |
| 60-69  | Rare      | ⚪ Silver   | Uncommon (<5000 in UK)      |
| <60    | Common    | 🟢 Green    | Very common (>5000 in UK)   |

## 🔐 API Keys Setup

```bash
# Create .env file in config/ folder
cp config/.env.example config/.env

# Edit with your keys:
# GOOGLE_CLOUD_VISION_API_KEY=your_key_here
# VEHICLE_DATA_API_KEY=your_key_here
```

## 📚 Documentation

- API Docs: `http://localhost:8000/docs` (Swagger UI)
- Frontend: `http://localhost:3000`

## 🧪 Running Tests

```bash
make test
pytest tests/
```

## 🐳 Docker Deployment

```bash
docker-compose up --build
```

## 🔗 External Resources

- [Google Cloud Vision API Pricing](https://cloud.google.com/vision/pricing)
- [Open Vehicle Databases](https://en.wikipedia.org/wiki/List_of_vehicle_registration_identifiers#United_Kingdom)
- [UK Number Plate Registration](https://www.ukregplates.co.uk/)

## 📝 License

MIT License - Use freely!

---

Built with ❤️ for the car enthusiast community