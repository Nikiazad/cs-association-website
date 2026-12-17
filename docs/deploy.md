# Backend Deployment

This project runs Django with Gunicorn and PostgreSQL using Docker Compose.

## Requirements
- Docker Desktop
- Docker Compose

## Configuration
Copy `.env.example` to `.env` and set your secret key and database password.
Do not commit `.env` to Git.

## Start the application
Run:

    docker compose up --build

The backend is available at http://localhost:8000/
The admin page is available at http://localhost:8000/admin/

## Create an administrator

    docker compose exec backend python manage.py createsuperuser

## View backend logs

    docker compose logs -f backend

## Stop the application

    docker compose down

To also delete the database and its stored data:

    docker compose down -v

Warning: The last command permanently deletes database data.
