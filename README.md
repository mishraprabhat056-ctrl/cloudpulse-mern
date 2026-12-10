# 1. Project Name & Description
**CloudPulse — Cloud Infrastructure Incident & SLA Status Tracker**

CloudPulse is a full-stack MERN web application designed for cloud operations and SRE teams to log infrastructure incidents, automatically enforce severity-based Service Level Agreement (SLA) deadlines, track investigation progress via an embedded audit log, and detect SLA breaches in real time.

---

# 2. Features & Functionality
- **Incident Creation & Validation:** Log incidents across core cloud services (`Compute Engine`, `Object Storage`, `Auth Gateway`, `Database Cluster`, `API Edge`) with severity levels (`Critical`, `High`, `Medium`, `Low`) and client/server validation.
- **Automated SLA Deadline Calculation:** Automatically computes target resolution deadlines on incident creation (`Critical`: 1h, `High`: 4h, `Medium`: 12h, `Low`: 24h) and flags overdue unresolved incidents with an `SLA Breached` indicator.
- **Lifecycle State Transitions & Audit Trail:** Move incidents through `Open` -> `Investigating` -> `Resolved` with optional resolution notes, recording every action with timestamps in an expandable audit log.
- **Live Search & Multi-Criteria Filtering:** Filter incidents dynamically by keyword search (title/service), status, and severity, alongside a live Active Incidents counter.
- **Centralized Error Handling:** Express error middleware standardizes validation errors, malformed MongoDB ObjectIds, and server faults into clean JSON responses.

---

# 3. Technologies Used
- **Frontend:** React.js (Vite), Axios, CSS3
- **Backend:** Node.js (ES Modules), Express.js
- **Database:** MongoDB Atlas, Mongoose ODM
- **Development & AI Tooling:** VS Code, Code0 VS Code Extension (`frigga.code0`), Git & GitHub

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
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/incidentApi.js
│   │   ├── components/
│   │   │   ├── IncidentForm.jsx
│   │   │   └── IncidentCard.jsx
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
├── docs/screenshots/
├── .gitignore
└── README.md