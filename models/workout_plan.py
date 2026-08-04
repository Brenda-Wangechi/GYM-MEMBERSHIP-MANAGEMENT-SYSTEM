from extensions import db
from datetime import datetime

class WorkoutPlan(db.Model):
    __tablename__ = "workout_plans"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String, nullable=False)
    description = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    trainer_id = db.Column(db.Integer, db.ForeignKey("trainers.id"), nullable=False)

    trainer = db.relationship("Trainer", back_populates="workout_plans")
    exercises = db.relationship("WorkoutPlanExercise", back_populates="workout_plan", cascade="all, delete-orphan")
    memberships = db.relationship("Membership", back_populates="workout_plan")

    def __repr__(self):
        return f"<WorkoutPlan {self.name}>"