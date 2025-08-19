from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import playlist, auth, mood, journal

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # You can restrict this to specific domains if needed
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers with clear prefixes
app.include_router(playlist.router, prefix="/music")
app.include_router(auth.router, prefix="/auth")
app.include_router(mood.router, prefix="/mood")
app.include_router(journal.router, prefix="/journal")

@app.get("/")
def read_root():
    return {"message": "MindEase backend is running 🚀"}
