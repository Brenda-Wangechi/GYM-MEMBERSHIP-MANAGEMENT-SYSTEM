from extensions import ma
from models.workout_plan import WorkoutPlan
from schemas.trainer_schema import trainer_schema
from schemas.workout_plan_exercise_schema import workout_plan_exercises_schema

class WorkoutPlanSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = WorkoutPlan
        load_instance = True
        include_fk = True

    trainer = ma.Nested(trainer_schema)
    exercises = ma.Nested(workout_plan_exercises_schema, many=True)

workout_plan_schema = WorkoutPlanSchema()
workout_plans_schema = WorkoutPlanSchema(many=True)

