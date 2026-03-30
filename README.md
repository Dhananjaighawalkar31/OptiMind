# OptiMind — Intelligent Decision Fatigue Optimization System

## Overview

Full-stack SaaS app that tracks decision events, computes Cognitive Load Index (CLI), and provides context-aware recommendations.

Structure:

- `backend`: Node.js + Express + PostgreSQL (Sequelize)
- `frontend`: Vue 3 (Options API) + Tailwind CSS

## Run

1. Backend: `.env` config, `npm install`, `npm run migrate`, `npm run dev`
2. Frontend: `cd frontend`, `npm install`, `npm run dev`

## Key features

- Event-driven model (`events` table)
- CLI formula and categories
- Recommendation rules
- OpenWeather integration
- JWT auth, password hashing
- Responsive dashboard, logger, analytics, recommendations
