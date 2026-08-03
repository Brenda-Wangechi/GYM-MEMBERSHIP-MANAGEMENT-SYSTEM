from flask import request, jsonify
from extensions import db
from models.workout_plan import WorkoutPlan
from schemas.workout_plan_schema import workout_plan_schema, workout_plans_schema


def get_workout_plans():
    plans = WorkoutPlan.query.all()
    return jsonify(workout_plans_schema.dump(plans))


def get_workout_plan(id):
    plan = WorkoutPlan.query.get(id)

    if not plan:
        return jsonify({"message": "Workout plan not found"}), 404

    return jsonify(workout_plan_schema.dump(plan))


def create_workout_plan():
    data = request.json

    plan = WorkoutPlan(
        name=data["name"],
        description=data.get("description"),
        trainer_id=data["trainer_id"]
    )

    db.session.add(plan)
    db.session.commit()

    return jsonify(workout_plan_schema.dump(plan)), 201


def update_workout_plan(id):
    plan = WorkoutPlan.query.get(id)

    if not plan:
        return jsonify({"message": "Workout plan not found"}), 404

    data = request.json

    plan.name = data.get("name", plan.name)
    plan.description = data.get(
        "description",
        plan.description
    )

    db.session.commit()

    return jsonify(workout_plan_schema.dump(plan))


def delete_workout_plan(id):
    plan = WorkoutPlan.query.get(id)

    if not plan:
        return jsonify({"message": "Workout plan not found"}), 404

    db.session.delete(plan)
    db.session.commit()

    return jsonify({"message": "Workout plan deleted"})