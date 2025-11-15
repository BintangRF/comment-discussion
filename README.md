# Comment Discussion

A comment discussion application with nested reply support, built with React + Vite for the frontend, Express + MySQL for the backend, and run via Docker Compose.

---

## Project Structure

```

comment-discussion/
│
├─ client/          # Frontend (React + Vite)
├─ server/          # Backend (Express + MySQL)
└─ docker-compose.yml

```

---

## Environment Configuration

### Frontend (`/client/.env`)

```

VITE_API_URL=[http://localhost:4000](http://localhost:4000)

```

### Backend (`/server/.env`)

```

# Server

PORT=4000

# MySQL

DB_HOST=db
DB_USER=root
DB_PASS=root
DB_NAME=comments_app
DB_PORT=3306

```

---

## Running the Project

1. Make sure Docker and Docker Compose are installed.
2. Run the following command in the project root:

```bash
docker compose up --build
```

3. Access the application:

- Frontend: `http://localhost:5173` (default Vite port)
- Backend API: `http://localhost:4000`

---

## Notes

- The MySQL database is automatically created according to the `.env` configuration.
- The frontend connects to the backend using `VITE_API_URL`.
