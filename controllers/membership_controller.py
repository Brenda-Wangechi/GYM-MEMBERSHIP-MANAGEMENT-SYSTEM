from flask import request, jsonify
from flask_jwt_extended import get_jwt_identity
from extensions import db
from models.membership import Membership
from schemas.membership_schema import membership_schema, memberships_schema


def get_my_membership():
    user_id = get_jwt_identity()
    membership = Membership.query.filter_by(user_id=user_id).first()

    if not membership:
        return jsonify({"message": "No membership found"}), 404

    return jsonify(membership_schema.dump(membership))


def get_memberships():
    memberships = Membership.query.all()
    return jsonify(memberships_schema.dump(memberships))


def get_membership(id):
    membership = Membership.query.get(id)

    if not membership:
        return jsonify({"message": "Membership not found"}), 404

    return jsonify(membership_schema.dump(membership))


def create_membership():
    data = request.json

    membership = Membership(
        membership_type=data["membership_type"],
        start_date=data["start_date"],
        expiry_date=data["expiry_date"],
        user_id=data["user_id"],
        workout_plan_id=data.get("workout_plan_id")
    )

    db.session.add(membership)
    db.session.commit()

    return jsonify(membership_schema.dump(membership)), 201


def update_membership(id):
    membership = Membership.query.get(id)

    if not membership:
        return jsonify({"message": "Membership not found"}), 404

    data = request.json

    membership.membership_type = data.get(
        "membership_type",
        membership.membership_type
    )
    membership.expiry_date = data.get(
        "expiry_date",
        membership.expiry_date
    )
    membership.workout_plan_id = data.get(
        "workout_plan_id",
        membership.workout_plan_id
    )

    db.session.commit()

    return jsonify(membership_schema.dump(membership))


def delete_membership(id):
    membership = Membership.query.get(id)

    if not membership:
        return jsonify({"message": "Membership not found"}), 404

    db.session.delete(membership)
    db.session.commit()

    return jsonify({"message": "Membership deleted"})
