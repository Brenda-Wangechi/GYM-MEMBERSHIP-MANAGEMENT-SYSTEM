from extensions import ma
from models.workout_plan import WorkoutPlan

class WorkoutPlanSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = WorkoutPlan
        load_instance = True
        include_relationships = True

workout_plan_schema = WorkoutPlanSchema()
workout_plans_schema = WorkoutPlanSchema(many=True)