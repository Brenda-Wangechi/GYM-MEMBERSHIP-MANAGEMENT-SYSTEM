from flask import request, jsonify
from extensions import db
from models.user import User
from schemas.user_schema import user_schema
from flask_jwt_extended import create_access_token
from werkzeug.security import generate_password_hash, check_password_hash


def register():
    data = request.json

    user = User(
        name=data["name"],
        email=data["email"],
        password=generate_password_hash(data["password"]),
        role=data.get("role", "member")
    )

    db.session.add(user)
    db.session.commit()

    return jsonify(user_schema.dump(user)), 201


def login():
    data = request.json

    user = User.query.filter_by(email=data["email"]).first()

    if not user or not check_password_hash(user.password, data["password"]):
        return jsonify({"message": "Invalid credentials"}), 401

    token = create_access_token(identity=user.id)

    return jsonify({
        "token": token,
        "user": user_schema.dump(user)
    })