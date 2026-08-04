from datetime import date, timedelta
from werkzeug.security import generate_password_hash

from app import app
from extensions import db
from models.user import User
from models.trainer import Trainer
from models.membership import Membership
from models.exercise import Exercise
from models.workout_plan import WorkoutPlan
from models.workout_plan_exercise import WorkoutPlanExercise


def seed():
    with app.app_context():
        # Drop & recreate all tables for a clean start
        db.drop_all()
        db.create_all()

        today = date.today()

        # ------------------------------------------------------------------
        # USERS
        # ------------------------------------------------------------------
        users = [
            User(
                name="Admin User",
                email="admin@fitgym.com",
                password=generate_password_hash("admin123"),
                role="admin",
            ),
            User(
                name="John Doe",
                email="john@example.com",
                password=generate_password_hash("password123"),
                role="member",
            ),
            User(
                name="Jane Smith",
                email="jane@example.com",
                password=generate_password_hash("password123"),
                role="member",
            ),
            User(
                name="Mike Johnson",
                email="mike@example.com",
                password=generate_password_hash("password123"),
                role="member",
            ),
            User(
                name="Sarah Kim",
                email="sarah@example.com",
                password=generate_password_hash("password123"),
                role="member",
            ),
        ]

        db.session.add_all(users)
        db.session.flush()  # assign ids

        # ------------------------------------------------------------------
        # TRAINERS
        # ------------------------------------------------------------------
        trainers = [
            Trainer(name="John Mwangi", email="mwangitrainer@fitgym.com"),
            Trainer(name="Alice Njeri", email="alice@fitgym.com"),
            Trainer(name="Brian Otieno", email="brian@fitgym.com"),
        ]

        db.session.add_all(trainers)
        db.session.flush()

        # ------------------------------------------------------------------
        # WORKOUT PLANS
        # ------------------------------------------------------------------
        plans = [
            WorkoutPlan(
                name="Full Body Strength",
                description="A complete strength program covering all major muscle groups.",
                trainer_id=trainers[0].id,
            ),
            WorkoutPlan(
                name="Upper Body Focus",
                description="Targets chest, back, shoulders, and arms.",
                trainer_id=trainers[1].id,
            ),
            WorkoutPlan(
                name="Cardio & Core",
                description="Improves endurance and core strength.",
                trainer_id=trainers[2].id,
            ),
        ]

        db.session.add_all(plans)
        db.session.flush()

        # ------------------------------------------------------------------
        # MEMBERSHIPS
        # ------------------------------------------------------------------
        memberships = [
            Membership(
                membership_type="Premium Plan",
                start_date=today,
                expiry_date=today + timedelta(days=365),
                user_id=users[1].id,
                workout_plan_id=plans[0].id,
            ),
            Membership(
                membership_type="Basic Plan",
                start_date=today,
                expiry_date=today + timedelta(days=180),
                user_id=users[2].id,
                workout_plan_id=plans[1].id,
            ),
            Membership(
                membership_type="VIP Plan",
                start_date=today,
                expiry_date=today + timedelta(days=365),
                user_id=users[3].id,
                workout_plan_id=plans[2].id,
            ),
            Membership(
                membership_type="Premium Plan",
                start_date=today,
                expiry_date=today + timedelta(days=90),
                user_id=users[4].id,
                workout_plan_id=plans[0].id,
            ),
        ]

        db.session.add_all(memberships)

        # ------------------------------------------------------------------
        # EXERCISES
        # ------------------------------------------------------------------
        exercises = [
            Exercise(
                name="Squats",
                description="Compound lower-body exercise for legs and glutes.",
                muscle_group="Legs",
            ),
            Exercise(
                name="Bench Press",
                description="Upper-body pressing exercise for chest, shoulders, and triceps.",
                muscle_group="Chest",
            ),
            Exercise(
                name="Deadlift",
                description="Full-body strength movement targeting the posterior chain.",
                muscle_group="Back",
            ),
            Exercise(
                name="Overhead Press",
                description="Shoulder pressing exercise for delts and triceps.",
                muscle_group="Shoulders",
            ),
            Exercise(
                name="Barbell Row",
                description="Back-strengthening exercise for lats and mid-back.",
                muscle_group="Back",
            ),
            Exercise(
                name="Bicep Curl",
                description="Isolation exercise for the biceps.",
                muscle_group="Arms",
            ),
            Exercise(
                name="Plank",
                description="Core stability exercise.",
                muscle_group="Core",
            ),
            Exercise(
                name="Running",
                description="Cardiovascular exercise for endurance.",
                muscle_group="Cardio",
            ),
        ]

        db.session.add_all(exercises)
        db.session.flush()

        # ------------------------------------------------------------------
        # WORKOUT PLAN EXERCISES (sets, reps, rest_time in seconds)
        # ------------------------------------------------------------------
        plan_exercises = [
            # Full Body Strength
            WorkoutPlanExercise(workout_plan_id=plans[0].id, exercise_id=exercises[0].id, sets=4, repetitions=12, rest_time=60),
            WorkoutPlanExercise(workout_plan_id=plans[0].id, exercise_id=exercises[1].id, sets=3, repetitions=10, rest_time=90),
            WorkoutPlanExercise(workout_plan_id=plans[0].id, exercise_id=exercises[2].id, sets=3, repetitions=8, rest_time=120),
            WorkoutPlanExercise(workout_plan_id=plans[0].id, exercise_id=exercises[6].id, sets=3, repetitions=45, rest_time=45),
            # Upper Body Focus
            WorkoutPlanExercise(workout_plan_id=plans[1].id, exercise_id=exercises[1].id, sets=4, repetitions=10, rest_time=90),
            WorkoutPlanExercise(workout_plan_id=plans[1].id, exercise_id=exercises[3].id, sets=3, repetitions=12, rest_time=60),
            WorkoutPlanExercise(workout_plan_id=plans[1].id, exercise_id=exercises[4].id, sets=3, repetitions=10, rest_time=90),
            WorkoutPlanExercise(workout_plan_id=plans[1].id, exercise_id=exercises[5].id, sets=3, repetitions=15, rest_time=45),
            # Cardio & Core
            WorkoutPlanExercise(workout_plan_id=plans[2].id, exercise_id=exercises[7].id, sets=1, repetitions=20, rest_time=120),
            WorkoutPlanExercise(workout_plan_id=plans[2].id, exercise_id=exercises[6].id, sets=4, repetitions=60, rest_time=30),
        ]

        db.session.add_all(plan_exercises)
        db.session.commit()

        # ------------------------------------------------------------------
        # SUMMARY
        # ------------------------------------------------------------------
        print("Database seeded successfully!")
        print(f"  Users: {len(users)}")
        print(f"  Trainers: {len(trainers)}")
        print(f"  Memberships: {len(memberships)}")
        print(f"  Exercises: {len(exercises)}")
        print(f"  Workout Plans: {len(plans)}")
        print(f"  Workout Plan Exercises: {len(plan_exercises)}")
        print()
        print("Admin login: admin@fitgym.com / admin123")
        print("Member login: john@example.com / password123")


if __name__ == "__main__":
    seed()

