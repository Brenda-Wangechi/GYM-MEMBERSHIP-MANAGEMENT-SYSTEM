from extensions import ma
from models.trainer import Trainer

class TrainerSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = Trainer
        load_instance = True
        include_relationships = True

trainer_schema = TrainerSchema()
trainers_schema = TrainerSchema(many=True)