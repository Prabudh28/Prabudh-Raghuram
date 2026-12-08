# Prabudh Raghuram: portfolio website

Personal portfolio for **Prabudh Raghuram**, Data & Business Analyst (MSc FinTech with Business Analytics, Distinction, University of Westminster). It presents experience, featured data projects, education, awards and certifications, with a working contact form.

## Features

- **Single-page portfolio:** experience timeline, filterable project gallery, education, awards and certifications
- **Contact form:** messages saved to MongoDB through a FastAPI backend, with optional forwarding to Google Sheets (see `GOOGLE_APPS_SCRIPT.md`)
- **Admin inbox:** password-protected endpoint to read contact messages (enabled only when `ADMIN_PASSWORD` is set)
- **Content in one file:** all text lives in `frontend/src/data/portfolioData.js`, so updating the CV means editing data, not components

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React (Create React App + CRACO), Tailwind CSS, shadcn/ui (Radix), Framer Motion |
| Backend | Python, FastAPI, Motor (async MongoDB driver), Pydantic |
| Database | MongoDB (Atlas free tier in production) |
| Hosting | Render.com (see `DEPLOYMENT_GUIDE.md`) |

## Run locally

```bash
# Backend
cd backend
cp .env.example .env          # set MONGO_URL, DB_NAME, ADMIN_PASSWORD
pip install -r requirements.txt
uvicorn server:app --reload --port 8001

# Frontend (new terminal)
cd frontend
cp .env.example .env          # REACT_APP_BACKEND_URL=http://localhost:8001
yarn install
yarn start
```

## Project structure

```
backend/        FastAPI app (server.py), requirements
frontend/       React app
  src/data/     portfolioData.js: all portfolio content
  src/sections/ page sections (hero, experience, projects, …)
DEPLOYMENT_GUIDE.md      free deployment on MongoDB Atlas + Render
GOOGLE_APPS_SCRIPT.md    optional contact-form → Google Sheets
```

Secrets are never committed: copy the `.env.example` files and fill them in locally or in the hosting dashboard.
