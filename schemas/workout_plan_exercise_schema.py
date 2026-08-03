from extensions import ma
from models.workout_plan_exercise import WorkoutPlanExercise

class WorkoutPlanExerciseSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = WorkoutPlanExercise
        load_instance = True
        include_relationships = True

workout_plan_exercise_schema = WorkoutPlanExerciseSchema()
workout_plan_exercises_schema = WorkoutPlanExerciseSchema(many=True)