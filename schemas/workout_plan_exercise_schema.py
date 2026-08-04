from extensions import ma
from models.workout_plan_exercise import WorkoutPlanExercise
from schemas.exercise_schema import exercise_schema

class WorkoutPlanExerciseSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = WorkoutPlanExercise
        load_instance = True
        include_fk = True

    exercise = ma.Nested(exercise_schema)

workout_plan_exercise_schema = WorkoutPlanExerciseSchema()
workout_plan_exercises_schema = WorkoutPlanExerciseSchema(many=True)

