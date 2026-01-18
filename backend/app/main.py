from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from .models import GoalRequest, GoalPlan
from .ai_service import generate_plan_from_goal

app = FastAPI(title="Goal Tracker AI API")

@app.get("/")
def read_root():
    return {"message": "Welcome to Goal Tracker AI API"}

@app.post("/generate-plan", response_model=GoalPlan)
async def create_plan(request: GoalRequest):
    """
    Recep l'objectiu i el termini, i retorna un pla generat per IA.
    """
    try:
        plan = await generate_plan_from_goal(request.goal, request.timeline, request.user_details)
        return plan
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
