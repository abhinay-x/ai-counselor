# AI Counsellor Prototype

This is a functional prototype for the **AI Counsellor**, a study-abroad guidance platform.

## Features
- **Authentication**: Signup/Login (JWT).
- **Onboarding**: Multi-step profile creation (Academic, Goals, Budget).
- **Dashboard**: Stage-based progress tracking.
- **AI Counsellor**: Chat interface for recommendations (currently mocked logic).
- **University Discovery**: Browse, Shortlist, and **Lock** universities.
- **Application Guidance**: Auto-generated tasks upon locking a university.

## Tech Stack
- **Frontend**: Next.js 15, Tailwind CSS, Zustand, Axios.
- **Backend**: FastAPI, SQLAlchemy, SQLite (or PostgreSQL), Pydantic.

## Prerequisites
- Node.js & npm
- Python 3.10+
- PostgreSQL (Optional, defaults to local DB if configured) or SQLite

## Setup Instructions

### 1. Backend
```bash
cd backend
# Create virtual environment (optional but recommended)
python -m venv venv
# Windows
.\venv\Scripts\activate
# Linux/Mac
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Seed Database (Universities)
python -m seed

# Run Server
uvicorn main:app --reload
```
API runs at `http://localhost:8000`.

### 2. Frontend
```bash
cd frontend
# Install dependencies
npm install

# Run Development Server
npm run dev
```
App runs at `http://localhost:3000`.

## Usage Flow
1. **Signup**: Create an account.
2. **Onboarding**: Fill in your profile details.
3. **Dashboard**: View your current stage (Stage 1).
4. **AI Chat**: Ask "Recommend universities" or "Help me lock".
5. **Universities**: Click "Lock & Apply" on a university.
6. **Dashboard**: Notice stage update (Stage 3).
7. **Application**: View generated To-Do list.

## Notes
- The AI logic is currently mocked in `backend/ai_counsellor.py` to work without an API key. 
- To add a real Gemini Key, update `backend/ai_counsellor.py` with `google-generativeai` logic.
