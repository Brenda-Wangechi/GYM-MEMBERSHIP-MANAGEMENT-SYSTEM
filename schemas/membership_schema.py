from extensions import ma
from models.membership import Membership

class MembershipSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = Membership
        load_instance = True
        include_relationships = True

membership_schema = MembershipSchema()
memberships_schema = MembershipSchema(many=True)