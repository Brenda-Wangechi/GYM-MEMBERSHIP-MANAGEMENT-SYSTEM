from extensions import db

class Trainer(db.Model):
    __tablename__ = "trainers"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String, nullable=False)
    email = db.Column(db.String, unique=True, nullable=False)

    workout_plans = db.relationship("WorkoutPlan", back_populates="trainer", cascade="all, delete-orphan")

    def __repr__(self):
        return f"<Trainer {self.name}>"