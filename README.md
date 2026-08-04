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

### Backend

- Python 3
- Flask
- Flask SQLAlchemy
- Flask Migrate
- Flask Marshmallow
- Flask JWT Extended
- Flask CORS
- SQLite (Development)
- PostgreSQL (Production Ready)

### Frontend

- React 19
- Vite
- Tailwind CSS 4
- React Router DOM
- Lucide React (icons)

---

# Project Structure

```
Gym-Membership-Management-System/
│
├── app.py                          # Entry point & all API routes
├── extensions.py                   # Flask extensions (db, migrate, jwt)
├── seed.py                         # Database seeder with demo data
├── Pipfile                         # Python dependencies (Pipenv)
│
├── controllers/
│   ├── auth_controller.py
│   ├── user_controller.py
│   ├── membership_controller.py
│   ├── trainer_controller.py
│   ├── workout_plan_controller.py
│   └── exercise_controller.py
│
├── models/
│   ├── user.py
│   ├── trainer.py
│   ├── membership.py
│   ├── workout_plan.py
│   ├── exercise.py
│   └── workout_plan_exercise.py
│
├── schemas/
│   ├── user_schema.py
│   ├── membership_schema.py
│   ├── trainer_schema.py
│   ├── workout_plan_schema.py
│   ├── exercise_schema.py
│   └── workout_plan_exercise_schema.py
│
├── migrations/                     # Alembic migration scripts
├── instance/                       # SQLite database location
│
└── client/                         # React frontend
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── components/
        ├── context/
        ├── pages/
        └── services/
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

This project uses **Pipenv** to manage Python dependencies. Install them from the `Pipfile`:

```bash
pip install pipenv
pipenv install
```

The key packages are:

```bash
Flask Flask-SQLAlchemy Flask-Migrate Flask-Marshmallow marshmallow-sqlalchemy Flask-JWT-Extended Flask-Cors python-dotenv psycopg2-binary
```

---

## Environment Variables

The application is configured directly in `app.py` (SQLite database and a JWT secret key). For a production deployment, you can override these via a `.env` file.

```
SECRET_KEY=your-secret-key

JWT_SECRET_KEY=your-jwt-secret

DATABASE_URL=sqlite:///gymflow.db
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

# Frontend Setup

```bash
cd client
npm install
npm run dev
```

The React app will be available at `http://localhost:5173`.

---

# Database Seeding

To populate the database with demo data:

```bash
python seed.py
```

This creates sample users, trainers, workout plans, exercises, and memberships.

**Demo credentials:**

| Role   | Email               | Password     |
|--------|---------------------|--------------|
| Admin  | admin@fitgym.com    | admin123     |
| Member | john@example.com    | password123  |

---

# Run the Application

Start the Flask API server:

```bash
python app.py
```

The API server will run on `http://localhost:5000`.

To run the frontend (in a separate terminal):

```bash
cd client
npm run dev
```

---

# API Endpoints

## Authentication

| Method | Endpoint        | Access | Description     |
|--------|-----------------|--------|-----------------|
| POST   | /register       | Public | Register User   |
| POST   | /login          | Public | Login           |

---

## Users

| Method | Endpoint        | Access | Description           |
|--------|-----------------|--------|-----------------------|
| GET    | /users/me       | Member | Get own profile       |
| PATCH  | /users/me       | Member | Update own profile    |
| GET    | /users          | Admin  | List all users        |
| GET    | /users/<id>     | Admin  | Get user by ID        |
| PATCH  | /users/<id>     | Admin  | Update any user       |
| DELETE | /users/<id>     | Admin  | Delete user           |

---

## Memberships

| Method | Endpoint              | Access | Description               |
|--------|-----------------------|--------|---------------------------|
| GET    | /memberships/me       | Member | Get own membership        |
| GET    | /memberships          | Admin  | List all memberships      |
| POST   | /memberships          | Admin  | Create membership         |
| PATCH  | /memberships/<id>     | Admin  | Update membership         |

---

## Trainers

| Method | Endpoint        | Access | Description      |
|--------|-----------------|--------|------------------|
| GET    | /trainers       | Admin  | List all trainers|
| POST   | /trainers       | Admin  | Add trainer      |
| PATCH  | /trainers/<id>  | Admin  | Update trainer   |
| DELETE | /trainers/<id>  | Admin  | Delete trainer   |

---

## Workout Plans

| Method | Endpoint              | Access | Description              |
|--------|-----------------------|--------|--------------------------|
| GET    | /workoutplans/me      | Member | Get own workout plan     |
| GET    | /workoutplans         | Admin  | List all workout plans   |
| POST   | /workoutplans         | Admin  | Create workout plan      |
| PATCH  | /workoutplans/<id>    | Admin  | Update workout plan      |
| DELETE | /workoutplans/<id>    | Admin  | Delete workout plan      |

---

## Exercises

| Method | Endpoint        | Access | Description      |
|--------|-----------------|--------|------------------|
| GET    | /exercises      | Admin  | List all exercises|
| POST   | /exercises      | Admin  | Create exercise  |
| PATCH  | /exercises/<id> | Admin  | Update exercise  |
| DELETE | /exercises/<id> | Admin  | Delete exercise  |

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