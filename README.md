# Job Board — CI/CD Learning Project

A basic full-stack job application app used to learn CI/CD with GitHub Actions.

## Stack
- **Backend**: Node.js + Express (port 5000)
- **Frontend**: React + Vite (port 5173)

## Running locally

```bash
# Backend
cd backend
npm install
npm run dev

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## Running tests

```bash
cd backend && npm test
cd frontend && npm test
```

## CI/CD
GitHub Actions runs on every push/PR to `main`:
1. Backend job — installs, tests
2. Frontend job — installs, tests, builds
