# 1. Project Name & Description
**CloudPulse — Cloud Infrastructure Incident & SLA Status Tracker**

CloudPulse is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application built for the Frigga Cloud Software Developer Intern technical challenge. It helps cloud operations and SRE teams log infrastructure incidents, automatically compute severity-based Service Level Agreement (SLA) deadlines, monitor live SLA countdowns and breach indicators, track status transitions in an embedded audit timeline, and filter active issues in real time.

---

# 2. Features & Functionality
- **Incident Creation & Validation:** Log incidents across core cloud services (`Compute Engine`, `Object Storage`, `Auth Gateway`, `Database Cluster`, `API Edge`) with severity levels (`Critical`, `High`, `Medium`, `Low`) and client/server validation.
- **Automated SLA Deadlines & Live Countdown:** Automatically calculates target resolution deadlines on incident creation (`Critical`: 1h, `High`: 4h, `Medium`: 12h, `Low`: 24h), displays a live remaining or overdue countdown on each incident card, and flags overdue unresolved incidents with an `SLA Breached` badge.
- **Lifecycle State Transitions & Audit Trail:** Move incidents through `Open` -> `Investigating` -> `Resolved` with optional operator notes, recording every action and timestamp in an expandable audit log.
- **Live Search, Multi-Criteria Filtering & KPIs:** Filter incidents dynamically by keyword search (title or service), status, and severity, alongside top-bar KPI counters for `Active Incidents`, `Critical Open`, and `SLA Breached`.
- **Centralized Error Handling:** Express error middleware standardizes validation errors, malformed MongoDB ObjectIds, and server faults into consistent JSON responses.

---

# 3. Technologies Used
- **Frontend:** React.js (Vite), Axios, CSS3
- **Backend:** Node.js (ES Modules), Express.js, CORS, dotenv
- **Database:** MongoDB Atlas, Mongoose ODM
- **Testing & Tooling:** Node.js built-in test runner (`node:test`, `node:assert/strict`), PowerShell `Invoke-RestMethod`, Code0 VS Code Extension (`frigga.code0`), Git & GitHub

---

# 4. Application Architecture
```text
cloudpulse-mern/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── models/Incident.js
│   │   ├── controllers/incidentController.js
│   │   ├── routes/incidentRoutes.js
│   │   ├── middleware/errorHandler.js
│   │   └── app.js
│   ├── tests/incidents.test.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/incidentApi.js
│   │   ├── components/
│   │   │   ├── IncidentForm.jsx
│   │   │   └── IncidentCard.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
├── docs/screenshots/
│   ├── dashboard.png
│   └── incident-card.png
├── .gitignore
└── README.md
```

**REST API Endpoints:**
- `GET /api/health` — Service health check
- `GET /api/incidents` — List incidents (supports `?status=`, `?severity=`, `?search=`)
- `POST /api/incidents` — Create a new incident, compute `slaDeadline`, and initialize the `timeline` audit log
- `PATCH /api/incidents/:id/status` — Update incident status and append a timeline entry with optional note
- `DELETE /api/incidents/:id` — Remove an incident record

---

# 5. Setup and Installation Instructions

### Prerequisites
- Node.js (LTS)
- MongoDB Atlas cluster and connection URI
- Git

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/cloudpulse-mern.git
   cd cloudpulse-mern
   ```
2. Install backend dependencies and configure environment variables:
   ```bash
   cd backend
   npm install
   ```
   Create `backend/.env`:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_atlas_connection_string
   ```
3. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```

---

# 6. Instructions to Run the Application
1. **Start the Backend API** (from `backend/`):
   ```bash
   npm run dev
   ```
   Verify the health endpoint at `http://localhost:5000/api/health` (`[http://127.0.0.1:5000/api/health](http://127.0.0.1:5000/api/health)`).
2. **Start the React Frontend** (in a second terminal, from `frontend/`):
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.
3. **Run Backend Integration Tests** (with the backend server running, from `backend/`):
   ```bash
   npm test
   ```

---

# 7. Screenshots or a Short Demonstration
- **CloudPulse Dashboard & Incident Creation Form:**
  ![CloudPulse Dashboard](docs/screenshots/dashboard.png)
- **Incident Card, SLA Target & Audit Log:**
  ![CloudPulse Incident Card](docs/screenshots/incident-card.png)

---

# 8. AI Development Experience
During development, I used the **Code0 VS Code Extension (`frigga.code0`)** as an engineering assistant to scaffold backend and frontend modules, design schemas and API calls, refine UI state and live SLA countdown logic, and troubleshoot runtime issues. Rather than accepting generated code blindly, I independently reviewed and verified every module against live MongoDB Atlas persistence, API responses, integration tests, and browser workflows.

---

# 9. Specific Tasks Using Code0
1. **Mongoose Schema & Automated SLA Hook (`backend/src/models/Incident.js`)**
   - **How Code0 helped:** Assisted in structuring the `Incident` schema with service, severity, and status enums, an embedded `timeline` subdocument array, and a `pre('save')` hook to assign `slaDeadline` and initial timeline history on creation.
   - **Independent verification:** Tested `POST /api/incidents` via PowerShell (`Invoke-RestMethod`), identified a Mongoose 7+ `next is not a function` error caused by passing `next` to the `pre('save')` hook, removed `next`, and verified saved documents in MongoDB Atlas.
   - **Final outcome:** New incidents automatically receive accurate SLA deadlines and initial audit entries upon creation.
2. **REST Controllers & Query Filtering (`backend/src/controllers/incidentController.js`)**
   - **How Code0 helped:** Helped organize CRUD handlers (`getIncidents`, `createIncident`, `updateIncidentStatus`, `deleteIncident`) and dynamic query filters for `status`, `severity`, and case-insensitive `search`.
   - **Independent verification:** Sent `GET`, `POST`, `PATCH`, and `DELETE` requests against the running API and verified HTTP status codes and response payloads.
   - **Final outcome:** Clean REST API supporting filtered incident retrieval, lifecycle updates, and deletion.
3. **React Components, KPI Header & SLA Countdown (`frontend/src/`)**
   - **How Code0 helped:** Assisted in splitting the UI into `incidentApi.js`, `IncidentForm.jsx`, `IncidentCard.jsx`, and `App.jsx` with form validation, status action buttons, audit log toggles, multi-metric KPI counters, and a live SLA countdown timer.
   - **Independent verification:** Tested creating, filtering, updating status with notes, inspecting audit logs, deleting incidents, and refreshing the browser to confirm database persistence.
   - **Final outcome:** Responsive, interactive operations dashboard synchronized with backend persistence.
4. **Debugging Exports, Connectivity & Integration Tests (`backend/tests/incidents.test.js`)**
   - **How Code0 helped:** Helped resolve a missing default export error in `Incident.js`, fix `package.json` JSON syntax when adding the `test` script, and write `node:test` integration tests covering health checks, validation errors, and full `POST -> PATCH -> DELETE` lifecycles.
   - **Independent verification:** Verified `npm run dev` startup, `/api/health` in the browser, and `npm test` passing all test cases with zero failures.
   - **Final outcome:** Repeatable automated backend test suite and reliable local startup workflow.