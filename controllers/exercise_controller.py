from flask import request, jsonify
from extensions import db
from models.exercise import Exercise
from schemas.exercise_schema import exercise_schema, exercises_schema


def get_exercises():
    exercises = Exercise.query.all()
    return jsonify(exercises_schema.dump(exercises))


def get_exercise(id):
    exercise = Exercise.query.get(id)

    if not exercise:
        return jsonify({"message": "Exercise not found"}), 404

    return jsonify(exercise_schema.dump(exercise))


def create_exercise():
    data = request.json

    exercise = Exercise(
        name=data["name"],
        description=data.get("description"),
        muscle_group=data.get("muscle_group")
    )

    db.session.add(exercise)
    db.session.commit()

    return jsonify(exercise_schema.dump(exercise)), 201


def update_exercise(id):
    exercise = Exercise.query.get(id)

    if not exercise:
        return jsonify({"message": "Exercise not found"}), 404

    data = request.json

    exercise.name = data.get("name", exercise.name)
    exercise.description = data.get(
        "description",
        exercise.description
    )
    exercise.muscle_group = data.get(
        "muscle_group",
        exercise.muscle_group
    )

    db.session.commit()

    return jsonify(exercise_schema.dump(exercise))


def delete_exercise(id):
    exercise = Exercise.query.get(id)

    if not exercise:
        return jsonify({"message": "Exercise not found"}), 404

    db.session.delete(exercise)
    db.session.commit()

    return jsonify({"message": "Exercise deleted"})