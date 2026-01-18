from pydantic import BaseModel
from typing import List, Optional

class UserDetails(BaseModel):
    # Detalls addicionals per personalitzar el pla (e.g., nivell actual, recursos)
    current_level: Optional[str] = None
    available_time_per_day: Optional[str] = "1 hour"

class GoalRequest(BaseModel):
    goal: str
    timeline: str  # e.g., "3 months", "2 weeks"
    user_details: Optional[UserDetails] = None

class ActionItem(BaseModel):
    day: int
    title: str
    description: str
    estimated_duration: str

class GoalPlan(BaseModel):
    goal_summary: str
    total_days: int
    actions: List[ActionItem]
    advice: Optional[str] = None
