# 🏋️ Gym Membership Management System

A Flask-based Gym Membership Management System that allows gym administrators and trainers to manage members, memberships, workout plans, trainers, and exercises through a RESTful API.

## 📌 Project Overview

This application is built using the Flask framework following a monolithic architecture. It provides secure authentication using JWT and supports CRUD operations for managing gym resources.

The system demonstrates:

- One-to-One relationships
- One-to-Many relationships
- Many-to-Many relationships
- Authentication and Authorization
- RESTful API design
- Database migrations
- Data serialization and validation

---

# Features

### Authentication

- User Registration
- User Login
- JWT Authentication
- Password Hashing
- Role-based Authorization (Admin / Member)

---

### User Management

- Create User
- View Users
- Update User
- Delete User

---

### Membership Management

Each member has one membership.

- Create Membership
- Renew Membership
- Update Membership
- Delete Membership

---

### Trainer Management

- Add Trainer
- View Trainers
- Update Trainer
- Delete Trainer

---

### Workout Plan Management

- Create Workout Plans
- Assign Workout Plans to Members
- Assign Trainers
- Update Workout Plans
- Delete Workout Plans

---

### Exercise Management

- Create Exercises
- Add Exercises to Workout Plans
- Specify:
  - Sets
  - Repetitions
  - Rest Time

---

# Technologies Used

- Python 3
- Flask
- Flask SQLAlchemy
- Flask Migrate
- Flask Marshmallow
- Marshmallow
- Flask JWT Extended
- Flask RESTful
- SQLite (Development)
- PostgreSQL (Production Ready)

---

# Project Structure

```
Gym-Membership-Management-System/
│
├── app/
│   ├── controllers/
│   │   ├── auth_controller.py
│   │   ├── user_controller.py
│   │   ├── membership_controller.py
│   │   ├── trainer_controller.py
│   │   ├── workout_controller.py
│   │   └── exercise_controller.py
│   │
│   ├── routes/
│   │   ├── auth_routes.py
│   │   ├── user_routes.py
│   │   ├── membership_routes.py
│   │   ├── trainer_routes.py
│   │   ├── workout_routes.py
│   │   └── exercise_routes.py
│   │
│   ├── models.py
│   ├── schemas.py
│   ├── config.py
│   ├── extensions.py
│   └── __init__.py
│
├── migrations/
├── instance/
├── requirements.txt
├── run.py
├── .env
└── README.md
```

---

# Database Relationships

## One-to-One

```
User
   │
   │
Membership
```

Each user has one membership.

---

## One-to-Many

```
Trainer
      │
      │
Workout Plans
```

One trainer can manage many workout plans.

---

## Many-to-Many

```
WorkoutPlan
      │
      │
WorkoutPlanExercise
      │
      │
Exercise
```

A workout plan contains many exercises.

An exercise can belong to many workout plans.

---

# Installation

## Clone the repository

```bash
git clone https://github.com/yourusername/Gym-Membership-Management-System.git
```

```bash
cd Gym-Membership-Management-System
```

---

## Create Virtual Environment

Ubuntu / Linux

```bash
python3 -m venv venv
```

Activate

```bash
source venv/bin/activate
```

Windows

```bash
python -m venv venv
```

```bash
venv\Scripts\activate
```

---

## Install Dependencies

```bash
pip install -r requirements.txt
```

or

```bash
pip install Flask Flask-SQLAlchemy Flask-Migrate Flask-Marshmallow marshmallow-sqlalchemy Flask-JWT-Extended Flask-RESTful python-dotenv Flask-Cors
```

---

## Environment Variables

Create a `.env` file.

```
SECRET_KEY=your-secret-key

JWT_SECRET_KEY=your-jwt-secret

DATABASE_URL=sqlite:///gym.db
```

---

# Database Migration

Initialize migrations

```bash
flask db init
```

Create migration

```bash
flask db migrate -m "Initial migration"
```

Apply migration

```bash
flask db upgrade
```

---

# Run the Application

```bash
python run.py
```

or

```bash
flask run
```

---

# API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /auth/register | Register User |
| POST | /auth/login | Login |

---

## Users

| Method | Endpoint |
|---------|----------|
| GET | /users |
| GET | /users/<id> |
| PATCH | /users/<id> |
| DELETE | /users/<id> |

---

## Memberships

| Method | Endpoint |
|---------|----------|
| POST | /memberships |
| GET | /memberships |
| GET | /memberships/<id> |
| PATCH | /memberships/<id> |
| DELETE | /memberships/<id> |

---

## Trainers

| Method | Endpoint |
|---------|----------|
| POST | /trainers |
| GET | /trainers |
| GET | /trainers/<id> |
| PATCH | /trainers/<id> |
| DELETE | /trainers/<id> |

---

## Workout Plans

| Method | Endpoint |
|---------|----------|
| POST | /workouts |
| GET | /workouts |
| GET | /workouts/<id> |
| PATCH | /workouts/<id> |
| DELETE | /workouts/<id> |

---

## Exercises

| Method | Endpoint |
|---------|----------|
| POST | /exercises |
| GET | /exercises |
| GET | /exercises/<id> |
| PATCH | /exercises/<id> |
| DELETE | /exercises/<id> |

---

# Future Improvements

- Attendance Tracking
- Payment Integration
- Membership Renewal Notifications
- BMI Calculator
- Workout Progress Tracking
- Trainer Scheduling
- Email Notifications
- Analytics Dashboard

---

# Authors

Developed as a Flask Monolithic Gym Membership Management System project using:

- Flask
- SQLAlchemy
- Marshmallow
- JWT Authentication
- Flask RESTful

---

# License

This project is intended for educational purposes and learning Flask application development.