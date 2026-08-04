from flask import request, jsonify
from flask_jwt_extended import get_jwt_identity
from werkzeug.security import generate_password_hash
from extensions import db
from models.user import User
from schemas.user_schema import user_schema, users_schema


def get_me():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)

    if not user:
        return jsonify({"message": "User not found"}), 404

    return jsonify(user_schema.dump(user))


def update_me():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)

    if not user:
        return jsonify({"message": "User not found"}), 404

    data = request.json

    user.name = data.get("name", user.name)
    user.email = data.get("email", user.email)

    if "password" in data and data["password"]:
        user.password = generate_password_hash(data["password"])

    db.session.commit()

    return jsonify(user_schema.dump(user))


def get_users():
    users = User.query.all()
    return jsonify(users_schema.dump(users))


def get_user(id):
    user = User.query.get(id)

    if not user:
        return jsonify({"message": "User not found"}), 404

    return jsonify(user_schema.dump(user))


def create_user():
    data = request.json

    user = User(
        name=data["name"],
        email=data["email"],
        password=data["password"],
        role=data.get("role", "member")
    )

    db.session.add(user)
    db.session.commit()

    return jsonify(user_schema.dump(user)), 201


def update_user(id):
    user = User.query.get(id)

    if not user:
        return jsonify({"message": "User not found"}), 404

    data = request.json

    user.name = data.get("name", user.name)
    user.email = data.get("email", user.email)
    user.role = data.get("role", user.role)

    db.session.commit()

    return jsonify(user_schema.dump(user))


def delete_user(id):
    user = User.query.get(id)

    if not user:
        return jsonify({"message": "User not found"}), 404

    db.session.delete(user)
    db.session.commit()

    return jsonify({"message": "User deleted"})