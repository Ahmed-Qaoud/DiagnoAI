from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from schemas import CBCInput, AnalysisResponse
from utils import models
from validators import validate_cbc_data
from logic import run_diagnosis

app = FastAPI(title="DiagnoAI API", version="1.0")

# CORS Setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_event():
    models.load_all()

@app.get("/")
async def root():
    return {"message": "DiagnoAI Backend API is running"}

@app.post("/api/analyze", response_model=AnalysisResponse)
async def analyze(data: CBCInput):
    # 1. Validation Layer
    is_valid, error_msg = validate_cbc_data(data)
    if not is_valid:
        return AnalysisResponse(
            status="error",
            stage="validation",
            message=error_msg
        )

    # 2. Diagnosis Logic (Stage 1, 2, 3)
    response = run_diagnosis(data)
    return response

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
