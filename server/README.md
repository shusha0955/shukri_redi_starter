# Shukri Redi - Server (Express)

## Quick start
1. cd server
2. npm install
3. copy .env.example to .env and fill in values
4. npm start

Endpoints:
- GET / -> healthcheck
- POST /api/auth/register -> register admin (use once)
- POST /api/auth/login -> login (returns JWT)
- GET /api/projects -> list projects
- POST /api/projects -> create project (protected)
- DELETE /api/projects/:id -> delete project (protected)
- POST /api/contact -> send contact email (requires SMTP env variables)
