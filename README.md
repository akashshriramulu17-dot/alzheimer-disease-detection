# Alzheimer's Disease Detection System

An AI-powered system for early detection of Alzheimer's disease using brain scan image analysis. Features user authentication, scan upload/analysis, and results tracking across web and mobile platforms.

**Disclaimer**: For educational and research purposes only. Not a replacement for professional medical diagnosis.

## Architecture

### Backend (Python/FastAPI)
- **Location**: `backend/`
- **Core Files**: `main.py`, `models.py`, `auth.py`, `analyze.py`
- **Features**: User registration/login, scan upload endpoint, AI analysis, database storage
- **Database**: SQLite (alzheimer.db)

### Frontend Web
- **Location**: `frontend-web/`
- **Features**: Login/register, scan upload, results display, history view

### Mobile App
- **Location**: `mobile-app/AlzheimerDetection/`
- **Framework**: React Native (basic scaffold)

## Running the Application

### Backend
```powershell
cd backend
& "C:\Program Files\Python310\python.exe" -m uvicorn main:app --reload
# Runs on http://127.0.0.1:8000
```

### Frontend
```powershell
cd frontend-web
& "C:\Program Files\Python310\python.exe" -m http.server 8080
# Open browser to http://localhost:8080
```

## Access Points
- **API**: http://localhost:8000
- **Web App**: http://localhost:8080
- **Swagger Docs**: http://localhost:8000/docs

## Key Features
- User registration and login with JWT authentication
- Upload and analyze brain scans (JPG, PNG, DICOM)
- AI-powered detection (currently dummy model, to be replaced with real TensorFlow CNN)
- Scan history tracking
- Responsive web interface

## File Structure
```
backend/
├── main.py (FastAPI server & endpoints)
├── models.py (SQLAlchemy database models)
├── auth.py (JWT & password authentication)
├── analyze.py (ML inference)
├── database.py (SQLite setup)
└── requirements.txt

frontend-web/
├── index.html (UI with login, register, upload)
├── styles.css (styling)
└── script.js (API interactions)

mobile-app/
└── AlzheimerDetection/
    └── App.js (React Native scaffold)
```