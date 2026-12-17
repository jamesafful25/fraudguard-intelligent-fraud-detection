

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.app.api.routes.predictions import router as prediction_router
from backend.app.api.routes.transactions import router as transaction_router
from backend.app.api.routes.dashboard import router as dashboard_router
from backend.app.api.routes.risk_analytics import router as risk_analytics_router
from backend.app.api.routes.model_intelligence import router as model_intelligence_router


app = FastAPI(
    title="FraudGuard API",
    description="Intelligent Fraud Detection and Monitoring System",
    version="1.0.0"
)


# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register API routes
app.include_router(prediction_router)
app.include_router(transaction_router)
app.include_router(dashboard_router)
app.include_router(risk_analytics_router)
app.include_router(model_intelligence_router)


@app.get("/")
def home():
    return {
        "message": "Welcome to FraudGuard API",
        "status": "running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "FraudGuard"
    }
