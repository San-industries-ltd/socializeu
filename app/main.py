from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.db import connect_db
from app.routers import auth, onboarding, parking

# Initialize FastAPI app with metadata
app = FastAPI(
    title="Socialize U API",
    version="2.0.0",
    description="Complete API for Socialize U platform with authentication, onboarding, and parking management",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Add CORS middleware to handle frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend domain
    allow_credentials=True,
    allow_methods=["*"],  # Allow all HTTP methods (GET, POST, OPTIONS, etc.)
    allow_headers=["*"],  # Allow all headers
)


@app.on_event("startup")
async def startup_event():
    """Initialize database connection on startup"""
    print("[app] Starting up and connecting to DB")
    await connect_db()


@app.get("/", tags=["Health"])
async def root():
    """Root endpoint"""
    return {
        "message": "Welcome to Socialize U API",
        "version": "2.0.0",
        "docs": "/docs",
        "health": "/health"
    }


@app.get("/health", tags=["Health"])
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "database": "connected",
        "version": "2.0.0"
    }


# Include all routers with their respective prefixes and tags
app.include_router(auth.router)
app.include_router(onboarding.router)
app.include_router(parking.router)
