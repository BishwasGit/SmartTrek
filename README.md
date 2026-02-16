# Smart Trek Nepal 🏔️

An intelligent trekking recommendation system for youth trekkers in Nepal.
Research-driven project focusing on personalized advisory using Machine Learning (Future Phase).

## Architecture
- **Backend**: Python FastAPI (Async, REST)
- **Frontend**: React.js + Tailwind CSS
- **Database**: PostgreSQL
- **Mapping**: Leaflet / GeoJSON

## Directory Structure
- `backend/`: FastAPI application
- `frontend/`: React application
- `database/`: Migrations and schemas
- `docs/`: Architecture and design documents

## Setup Instructions

### Backend
1. Navigate to `backend/`
2. Create virtual env: `python -m venv venv`
3. Activate: `source venv/bin/activate`
4. Install: `pip install -r requirements.txt`
5. Run: `python app/main.py` (or `uvicorn app.main:app --reload`)

### Frontend
1. Navigate to `frontend/`
2. Install: `npm install`
3. Run: `npm run dev`

### Database
Ensure PostgreSQL is running and credentials in `backend/.env` match.
(See `app/core/config.py` for defaults).

### Appendix 

<img src="FireShot Capture 001 - Smart Trek - localhost.png">
<img src="FireShot Capture 002 - Smart Trek - localhost.png">
<img src="FireShot Capture 004 - Smart Trek - localhost.png">
<img src="FireShot Capture 006 - Smart Trek - localhost.png">
