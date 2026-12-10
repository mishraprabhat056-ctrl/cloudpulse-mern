# CloudPulse — Cloud Infrastructure Incident & SLA Tracker

Full-stack MERN application built for the Frigga Cloud Software Developer Intern technical challenge.

## Features
- **Incident Lifecycle Management:** Create incidents with service, severity, title, and diagnostics; transition statuses (`Open` -> `Investigating` -> `Resolved`) with optional update notes; delete incidents.
- **Automated SLA Deadlines & Audit Timeline:** Mongoose `pre('save')` hook calculates SLA deadlines based on severity and records an initial timeline event, with subsequent status transitions appended to the embedded audit log.
- **Search & Filtering:** Filter incidents dynamically by search query, status, and severity.
- **Centralized Error Handling:** Express middleware handles validation errors, malformed IDs, and unexpected server faults consistently.

## Tech Stack
- **Frontend:** React (Vite), Axios, CSS
- **Backend:** Node.js, Express (ES Modules), Mongoose
- **Database:** MongoDB Atlas

## Local Setup

### 1. Backend
```bash
cd backend
npm install
# Create .env with PORT=5000 and MONGO_URI=<your-mongodb-atlas-uri>
npm run dev