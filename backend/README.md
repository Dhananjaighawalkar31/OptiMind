# OptiMind Backend

Express API for OptiMind decision fatigue system. PostgreSQL via Sequelize.

## Getting started

1. Copy `.env.example` to `.env` and set values.
2. `npm install`
3. `npm run migrate`
4. `npm run dev`

## API

- POST /api/auth/register
- POST /api/auth/login
- POST /api/events
- GET /api/events
- GET /api/fatigue?lat=&lon=
- GET /api/fatigue/history
- GET /api/recommendations
- POST /api/recommendations
- GET /api/analytics

Auth: Bearer token on protected endpoints.
