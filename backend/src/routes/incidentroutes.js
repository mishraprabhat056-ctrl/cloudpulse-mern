import express from 'express';
import {
  getIncidents,
  createIncident,
  updateIncidentStatus,
  deleteIncident,
} from '../controllers/incidentController.js';

const router = express.Router();

router.route('/').get(getIncidents).post(createIncident);
router.route('/:id/status').patch(updateIncidentStatus);
router.route('/:id').delete(deleteIncident);

export default router;