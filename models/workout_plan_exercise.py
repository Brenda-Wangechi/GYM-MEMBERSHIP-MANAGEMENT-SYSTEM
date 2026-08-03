from extensions import db

class WorkoutPlanExercise(db.Model):
    __tablename__ = "workout_plan_exercises"

    id = db.Column(db.Integer, primary_key=True)

    workout_plan_id = db.Column(db.Integer, db.ForeignKey("workout_plans.id"), nullable=False)
    exercise_id = db.Column(db.Integer, db.ForeignKey("exercises.id"), nullable=False)

    sets = db.Column(db.Integer, nullable=False)
    repetitions = db.Column(db.Integer, nullable=False)
    rest_time = db.Column(db.Integer, nullable=False)

    workout_plan = db.relationship("WorkoutPlan", back_populates="exercises")
    exercise = db.relationship("Exercise", back_populates="workout_plans")

    def __repr__(self):
        return f"<WorkoutPlanExercise {self.id}>"