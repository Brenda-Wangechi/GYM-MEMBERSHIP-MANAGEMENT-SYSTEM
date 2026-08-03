from flask import Flask
from flask_cors import CORS

from extensions import db,jwt , migrate

# Import models for migrations
from models.user import User
from models.membership import Membership
from models.trainer import Trainer
from models.workout_plan import WorkoutPlan
from models.exercise import Exercise
from models.workout_plan_exercise import WorkoutPlanExercise

app = Flask(__name__)

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///gymflow.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
app.config["JWT_SECRET_KEY"] = "secret-key"

db.init_app(app)
migrate.init_app(app, db)
jwt.init_app(app)
CORS(app)

if __name__ == "__main__":
    app.run(debug=True , port= 5000)