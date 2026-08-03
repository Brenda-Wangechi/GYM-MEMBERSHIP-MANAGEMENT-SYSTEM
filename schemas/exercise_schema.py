from extensions import ma
from models.exercise import Exercise

class ExerciseSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = Exercise
        load_instance = True
        include_relationships = True

exercise_schema = ExerciseSchema()
exercises_schema = ExerciseSchema(many=True)