
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.contact import router as contact_router

app = FastAPI(
    title="Velabisekh Portfolio API",
    description="Backend API for portfolio contact form",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://velabisekh-portfolio-js3whezft-velabisekhs-projects.vercel.app",
        "https://velabisekh-portfolio.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Welcome to Velabisekh Portfolio API"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "Portfolio API"
    }


app.include_router(contact_router)
