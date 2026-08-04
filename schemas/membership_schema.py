from extensions import ma
from models.membership import Membership
from schemas.workout_plan_schema import workout_plan_schema

class MembershipSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = Membership
        load_instance = True
        include_fk = True

    workout_plan = ma.Nested(workout_plan_schema)

membership_schema = MembershipSchema()
memberships_schema = MembershipSchema(many=True)

