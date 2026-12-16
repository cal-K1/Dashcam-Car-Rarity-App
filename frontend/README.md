# UK Card Rarity App - Frontend

## Quick Start Instructions

### Development Setup (Local Testing)
```bash
# 1. Install dependencies
pip install fastapi uvicorn python-multipart

# 2. Run the server with static file support
uvicorn api.main:app --reload --host 0.0.0.0 --port 8000

# 3. Visit http://localhost:8000/frontend in your browser
```

### Production Deployment
```bash
# Copy frontend files to production server
cp -r frontend/* /var/www/uk-card-app/

# Run FastAPI with static file serving included
uvicorn api.main:app --host 0.0.0.0 --port 8000 --workers 4
```

## Features

- **User Authentication**: Create account, login, session tokens
- **File Upload Analysis**: Upload car footage for plate detection
- **Card Collection System**: Collect vehicle cards with rarity stats
- **Consistent Rarity**: Same car always gets same rarity (via fingerprinting)
- **Statistics Dashboard**: View collection stats and tier distribution

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Create new user account
- `POST /api/v1/auth/login` - Login and get token
- `GET /api/v1/auth/verify` - Verify auth token

### Analysis (with authentication)
- `POST /api/v1/collection/analyze` - Upload image, detect plate, lookup, calculate rarity, add to collection

### Collection Management
- `GET /api/v1/collection/{username}` - Get user's complete collection with stats

## Static Files
The frontend is served from `/frontend` directory. Access at:
```
http://your-server:8000/frontend
```

All files are committed to Git and deployed via `index.html`.
