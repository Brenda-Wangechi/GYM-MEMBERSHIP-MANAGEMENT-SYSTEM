from flask import Flask
from flask_cors import CORS
from extensions import db, migrate, jwt

app = Flask(__name__)

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///gym.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
app.config["JWT_SECRET_KEY"] = "secret"

CORS(app)

db.init_app(app)
migrate.init_app(app, db)
jwt.init_app(app)

from models.user import User
from models.trainer import Trainer
from models.membership import Membership
from models.exercise import Exercise
from models.workout_plan import WorkoutPlan
from models.workout_plan_exercise import WorkoutPlanExercise

from controllers import auth_controller
from controllers import user_controller
from controllers import trainer_controller
from controllers import membership_controller
from controllers import exercise_controller
from controllers import workout_plan_controller

if __name__ == "__main__":
    app.run(debug=True)