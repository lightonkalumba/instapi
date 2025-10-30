"""
InstAPI Backend Server
Main FastAPI application that handles API generation and deployment
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List, Dict
import os
from dotenv import load_dotenv
import time

from generator import APIGenerator
from deployer import ModalDeployer

# Load environment variables
load_dotenv()

# Initialize FastAPI app
app = FastAPI(
    title="InstAPI",
    description="Generate and deploy APIs from natural language",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize generator and deployer
generator = APIGenerator()
deployer = ModalDeployer()

# Request/Response models
class GenerateRequest(BaseModel):
    description: str
    auto_deploy: bool = True

class GenerateResponse(BaseModel):
    status: str
    code: str
    endpoint_name: str
    description: str
    validation: Dict
    deployment: Optional[Dict] = None
    generation_time: float
    deployment_time: Optional[float] = None
    total_time: float

class DeploymentInfo(BaseModel):
    endpoint_name: str
    status: str
    urls: List[Dict]
    app_name: str

# Endpoints
@app.get("/")
def root():
    """API root endpoint"""
    return {
        "name": "InstAPI",
        "version": "1.0.0",
        "status": "running",
        "endpoints": {
            "generate": "/api/generate",
            "deployments": "/api/deployments",
            "health": "/health"
        }
    }

@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "timestamp": time.time()
    }

@app.post("/api/generate", response_model=GenerateResponse)
async def generate_api(request: GenerateRequest):
    """
    Generate API code from natural language description
    Optionally auto-deploy to Modal
    """
    start_time = time.time()

    try:
        # Step 1: Generate code
        generation_start = time.time()
        result = generator.generate_api_code(request.description)
        generation_time = time.time() - generation_start

        if result["status"] != "success":
            raise HTTPException(
                status_code=500,
                detail=f"Code generation failed: {result.get('error', 'Unknown error')}"
            )

        # Step 2: Validate code
        validation = generator.validate_code(result["code"])

        if not validation["valid"]:
            return GenerateResponse(
                status="error",
                code=result["code"],
                endpoint_name=result["endpoint_name"],
                description=request.description,
                validation=validation,
                generation_time=generation_time,
                total_time=time.time() - start_time
            )

        # Step 3: Deploy if requested
        deployment_result = None
        deployment_time = None

        if request.auto_deploy:
            deployment_start = time.time()
            deployment_result = deployer.deploy_api(
                result["code"],
                result["endpoint_name"]
            )
            deployment_time = time.time() - deployment_start

        total_time = time.time() - start_time

        return GenerateResponse(
            status="success",
            code=result["code"],
            endpoint_name=result["endpoint_name"],
            description=request.description,
            validation=validation,
            deployment=deployment_result,
            generation_time=generation_time,
            deployment_time=deployment_time,
            total_time=total_time
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error: {str(e)}"
        )

@app.get("/api/deployments")
def list_deployments():
    """List all deployed APIs"""
    deployments = deployer.list_deployments()
    return {
        "count": len(deployments),
        "deployments": deployments
    }

@app.get("/api/deployments/{endpoint_name}")
def get_deployment(endpoint_name: str):
    """Get deployment information for a specific endpoint"""
    deployment = deployer.get_deployment_status(endpoint_name)

    if not deployment:
        raise HTTPException(
            status_code=404,
            detail=f"Deployment not found: {endpoint_name}"
        )

    return deployment

@app.post("/api/validate")
def validate_code(code: str):
    """Validate Python code for deployment"""
    validation = generator.validate_code(code)
    return validation

# Example APIs for testing/demo
@app.get("/api/examples")
def get_examples():
    """Get example API descriptions for demo"""
    return {
        "examples": [
            {
                "id": 1,
                "title": "Email Validator",
                "description": "API that checks if an email address is valid and returns domain information"
            },
            {
                "id": 2,
                "title": "Random Quote",
                "description": "API that returns a random inspirational quote"
            },
            {
                "id": 3,
                "title": "UUID Generator",
                "description": "API that generates unique UUIDs in different formats"
            },
            {
                "id": 4,
                "title": "Temperature Converter",
                "description": "API that converts temperatures between Celsius, Fahrenheit, and Kelvin"
            },
            {
                "id": 5,
                "title": "Password Generator",
                "description": "API that generates secure random passwords with customizable length and complexity"
            },
            {
                "id": 6,
                "title": "JSON Validator",
                "description": "API that validates JSON strings and returns formatting errors if any"
            },
            {
                "id": 7,
                "title": "Base64 Encoder/Decoder",
                "description": "API that encodes and decodes Base64 strings"
            },
            {
                "id": 8,
                "title": "Word Counter",
                "description": "API that counts words, characters, and sentences in a text"
            },
            {
                "id": 9,
                "title": "Color Converter",
                "description": "API that converts colors between HEX, RGB, and HSL formats"
            },
            {
                "id": 10,
                "title": "Timezone Converter",
                "description": "API that converts times between different timezones"
            }
        ]
    }

# Run the server
if __name__ == "__main__":
    import uvicorn

    port = int(os.getenv("PORT", 8000))
    host = os.getenv("HOST", "0.0.0.0")

    print(f"🚀 Starting InstAPI server on {host}:{port}")
    print(f"📚 API docs available at http://{host}:{port}/docs")

    uvicorn.run(app, host=host, port=port)
