from extensions import db

class Membership(db.Model):
    __tablename__ = "memberships"

    id = db.Column(db.Integer, primary_key=True)
    membership_type = db.Column(db.String, nullable=False)
    start_date = db.Column(db.Date, nullable=False)
    expiry_date = db.Column(db.Date, nullable=False)

    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), unique=True)
    workout_plan_id = db.Column(db.Integer, db.ForeignKey("workout_plans.id"))

    user = db.relationship("User", back_populates="membership")
    workout_plan = db.relationship("WorkoutPlan", back_populates="memberships")

    def __repr__(self):
        return f"<Membership {self.membership_type}>"
