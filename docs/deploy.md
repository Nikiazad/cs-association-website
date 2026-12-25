# Backend Dockerfile (Gunicorn)

Run all commands from the repository root.

## 1. Build the image

    docker build -t cs-backend ./backend

## 2. Start the database

Uses the existing `db` service from `docker-compose.yml`:

    docker compose up -d db

## 3. Run migrations

Replace `<secret-key>` with any long random string. Do not commit real secrets.

    docker run --rm --network cs-association-website_default -e DJANGO_SECRET_KEY=<secret-key> -e POSTGRES_HOST=db cs-backend python manage.py migrate

## 4. Run the backend

    docker run --rm --network cs-association-website_default -p 8000:8000 -e DJANGO_SECRET_KEY=<secret-key> -e POSTGRES_HOST=db cs-backend

Check: http://localhost:8000/api/health/ should return `{"status": "ok"}`.

## 5. Stop

Press `Ctrl+C`, then:

    docker compose down

## Notes

- The network name comes from the repository folder name. If yours differs, find it with `docker network ls`.
- If your database password is not the default, add `-e POSTGRES_PASSWORD=<password>` to steps 3 and 4.
