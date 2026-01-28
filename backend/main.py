from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import engine
from . import models
from .auth import router as auth_router
from .profile import router as profile_router
from .users import router as users_router
from . import universities, tasks, ai_counsellor

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router, prefix="/auth", tags=["auth"])
app.include_router(profile_router, tags=["profile"])
app.include_router(users_router, tags=["users"])
app.include_router(universities.router, prefix="/universities", tags=["universities"])
app.include_router(tasks.router, prefix="/tasks", tags=["tasks"])
app.include_router(ai_counsellor.router, prefix="/ai", tags=["ai"])

@app.get("/")
def read_root():
    return {"message": "AI Counsellor API is running"}
