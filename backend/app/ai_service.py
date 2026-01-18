import asyncio
from .models import GoalPlan, ActionItem, UserDetails

async def generate_plan_from_goal(goal: str, timeline: str, details: UserDetails) -> GoalPlan:
    """
    Aquesta funció simula la crida a una IA (Com OpenAI GPT-4) per generar el pla.
    Aquí hi haurà la lògica de prompt engineering per convertir l'objectiu en tasques.
    """
    
    # TODO: Integrar aquí la crida real a OpenAI API
    # prompt = f"Create a detailed plan for '{goal}' over '{timeline}'..."
    
    # Simulació de resposta per 'posar-se en forma'
    simulated_actions = []
    
    # Lògica simple de simulació
    if "forma" in goal.lower() or "fit" in goal.lower():
        simulated_actions = [
            ActionItem(day=1, title="Avaluació inicial", description="Mesura el teu pes i capacitats actuals.", estimated_duration="30 min"),
            ActionItem(day=2, title="Caminada lleugera", description="Camina 30 minuts a bon ritme.", estimated_duration="30 min"),
            ActionItem(day=3, title="Descans actiu", description="Estiraments suaus.", estimated_duration="15 min"),
            ActionItem(day=4, title="Entrenament de força bàsic", description="Flexions i esquats (3 sèries de 10).", estimated_duration="45 min"),
        ]
        summary = f"Pla d'inici per posar-se en forma en {timeline}."
    else:
        simulated_actions = [
            ActionItem(day=1, title="Planificació", description="Defineix els passos concrets.", estimated_duration="1 hour"),
            ActionItem(day=2, title="Recerca", description="Busca informació necessària.", estimated_duration="2 hours"),
        ]
        summary = f"Pla personalitzat per: {goal}"

    return GoalPlan(
        goal_summary=summary,
        total_days=30, # Això hauria de dependre del timeline
        actions=simulated_actions,
        advice="Recorda ser constant i no desanimar-te si falles un dia."
    )
