from flask import request, jsonify
from extensions import db
from models.trainer import Trainer


def get_trainers():
    trainers = Trainer.query.all()

    return jsonify([
        {
            "id": trainer.id,
            "name": trainer.name,
            "email": trainer.email
        }
        for trainer in trainers
    ])


def get_trainer(id):
    trainer = Trainer.query.get(id)

    if not trainer:
        return jsonify({"message": "Trainer not found"}), 404

    return jsonify({
        "id": trainer.id,
        "name": trainer.name,
        "email": trainer.email
    })


def create_trainer():
    data = request.json

    trainer = Trainer(
        name=data["name"],
        email=data["email"]
    )

    db.session.add(trainer)
    db.session.commit()

    return jsonify({
        "message": "Trainer created",
        "id": trainer.id
    }), 201


def update_trainer(id):
    trainer = Trainer.query.get(id)

    if not trainer:
        return jsonify({"message": "Trainer not found"}), 404

    data = request.json

    trainer.name = data.get("name", trainer.name)
    trainer.email = data.get("email", trainer.email)

    db.session.commit()

    return jsonify({"message": "Trainer updated"})


def delete_trainer(id):
    trainer = Trainer.query.get(id)

    if not trainer:
        return jsonify({"message": "Trainer not found"}), 404

    db.session.delete(trainer)
    db.session.commit()

    return jsonify({"message": "Trainer deleted"})