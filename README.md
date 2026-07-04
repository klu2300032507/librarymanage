# Full Stack Library Management System

A production-ready Full Stack Library Management System built with Spring Boot (Java) and React (Vite).

## Features
- **Authentication**: JWT-based stateless authentication.
- **Role-based Access**: Users and Admin dashboards.
- **Core Workflows**: Borrow and return books with transaction safety.
- **Automated Fines**: Real-time fine calculation with a 2-day grace period.
- **Cloud-Ready**: Prepared for Vercel (Frontend) and Render (Backend) deployments.

## Local Development (Docker Compose)
The easiest way to run the backend and database locally is via Docker Compose.
1. Run `docker-compose up -d --build`.
2. This starts MySQL on `3306` and the Spring Boot backend on `8080`.
3. For the frontend, navigate to `frontend/`, run `npm install` and `npm run dev`.

## Manual Local Development
### Backend
1. Copy `backend/.env.example` to `backend/.env` and update credentials.
2. Run `mvn spring-boot:run` in the `backend/` directory.

### Frontend
1. Copy `frontend/.env.example` to `frontend/.env`.
2. Run `npm install` then `npm run dev`.

## Deployment

### Backend (Render)
1. Push the repository to GitHub.
2. Connect the repository in Render and create a new **Web Service**.
3. Use the generated `render.yaml` as the blueprint, or manually configure:
   - **Environment**: Docker
   - **Environment Variables**: Add your managed MySQL credentials (`DB_URL`, `DB_USERNAME`, `DB_PASSWORD`), a generated `JWT_SECRET`, and your Vercel `FRONTEND_URL`.

### Frontend (Vercel)
1. Import the repository in Vercel.
2. Set the framework preset to **Vite**.
3. Set the root directory to `frontend`.
4. Add the Environment Variable `VITE_API_URL` pointing to your Render backend URL.
5. Deploy. The `vercel.json` ensures that client-side routing works smoothly.
