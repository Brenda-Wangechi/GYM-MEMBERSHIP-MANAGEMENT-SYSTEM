from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import jwt_required
from extensions import db, migrate, jwt
from controllers.auth_controller import admin_required

app = Flask(__name__)

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///gymflow.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
app.config["JWT_SECRET_KEY"] = "gymflow-super-secret-key-2026-change-this"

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


# Authentication

@app.route("/register", methods=["POST"])
def register():
    return auth_controller.register()


@app.route("/login", methods=["POST"])
def login():
    return auth_controller.login()


# Users

@app.route("/users/me", methods=["GET"])
@jwt_required()
def get_me():
    return user_controller.get_me()


@app.route("/users/me", methods=["PATCH"])
@jwt_required()
def update_me():
    return user_controller.update_me()


@app.route("/users", methods=["GET"])
@admin_required
def get_users():
    return user_controller.get_users()


@app.route("/users/<int:id>", methods=["GET"])
@admin_required
def get_user(id):
    return user_controller.get_user(id)


@app.route("/users/<int:id>", methods=["PATCH"])
@admin_required
def update_user(id):
    return user_controller.update_user(id)


@app.route("/users/<int:id>", methods=["DELETE"])
@admin_required
def delete_user(id):
    return user_controller.delete_user(id)


# Trainers

@app.route("/trainers", methods=["GET"])
@admin_required
def get_trainers():
    return trainer_controller.get_trainers()


@app.route("/trainers", methods=["POST"])
@admin_required
def create_trainer():
    return trainer_controller.create_trainer()


@app.route("/trainers/<int:id>", methods=["PATCH"])
@admin_required
def update_trainer(id):
    return trainer_controller.update_trainer(id)


@app.route("/trainers/<int:id>", methods=["DELETE"])
@admin_required
def delete_trainer(id):
    return trainer_controller.delete_trainer(id)


# Memberships

@app.route("/memberships/me", methods=["GET"])
@jwt_required()
def get_my_membership():
    return membership_controller.get_my_membership()


@app.route("/memberships", methods=["GET"])
@admin_required
def get_memberships():
    return membership_controller.get_memberships()


@app.route("/memberships", methods=["POST"])
@admin_required
def create_membership():
    return membership_controller.create_membership()


@app.route("/memberships/<int:id>", methods=["PATCH"])
@admin_required
def update_membership(id):
    return membership_controller.update_membership(id)


# Exercises

@app.route("/exercises", methods=["GET"])
@admin_required
def get_exercises():
    return exercise_controller.get_exercises()


@app.route("/exercises", methods=["POST"])
@admin_required
def create_exercise():
    return exercise_controller.create_exercise()


@app.route("/exercises/<int:id>", methods=["PATCH"])
@admin_required
def update_exercise(id):
    return exercise_controller.update_exercise(id)


@app.route("/exercises/<int:id>", methods=["DELETE"])
@admin_required
def delete_exercise(id):
    return exercise_controller.delete_exercise(id)


# Workout Plans

@app.route("/workoutplans/me", methods=["GET"])
@jwt_required()
def get_my_workout_plan():
    return workout_plan_controller.get_my_workout_plan()


@app.route("/workoutplans", methods=["GET"])
@admin_required
def get_workout_plans():
    return workout_plan_controller.get_workout_plans()


@app.route("/workoutplans", methods=["POST"])
@admin_required
def create_workout_plan():
    return workout_plan_controller.create_workout_plan()


@app.route("/workoutplans/<int:id>", methods=["PATCH"])
@admin_required
def update_workout_plan(id):
    return workout_plan_controller.update_workout_plan(id)


@app.route("/workoutplans/<int:id>", methods=["DELETE"])
@admin_required
def delete_workout_plan(id):
    return workout_plan_controller.delete_workout_plan(id)


if __name__ == "__main__":
    app.run(debug=True)