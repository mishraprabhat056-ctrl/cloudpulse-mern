import mongoose from 'mongoose';
import Incident from '../models/Incident.js';

// GET /api/incidents?status=...&severity=...&search=...
export const getIncidents = async (req, res, next) => {
  try {
    const { status, severity, search } = req.query;
    const filter = {};

    if (status && status !== 'All') filter.status = status;
    if (severity && severity !== 'All') filter.severity = severity;
    if (search && search.trim()) {
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [
        { title: { $regex: escaped, $options: 'i' } },
        { service: { $regex: escaped, $options: 'i' } },
      ];
    }

    const incidents = await Incident.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: incidents.length, data: incidents });
  } catch (err) {
    next(err);
  }
};

// POST /api/incidents
export const createIncident = async (req, res, next) => {
  try {
    const { title, service, severity, description } = req.body;
    const incident = await Incident.create({ title, service, severity, description });
    res.status(201).json({ success: true, data: incident });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/incidents/:id/status
export const updateIncidentStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, note } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid Incident ID format' });
    }

    const allowedStatuses = ['Open', 'Investigating', 'Resolved'];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }

    const incident = await Incident.findById(id);
    if (!incident) {
      return res.status(404).json({ success: false, message: 'Incident not found' });
    }

    const previousStatus = incident.status;
    incident.status = status;
    const cleanNote = typeof note === 'string' ? note.trim() : '';
    const logMessage = cleanNote
      ? `Status changed (${previousStatus} → ${status}): ${cleanNote}`
      : `Status changed from ${previousStatus} to ${status}`;
    incident.timeline.push({ action: logMessage });

    await incident.save();
    res.status(200).json({ success: true, data: incident });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/incidents/:id
export const deleteIncident = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid Incident ID format' });
    }

    const incident = await Incident.findByIdAndDelete(id);
    if (!incident) {
      return res.status(404).json({ success: false, message: 'Incident not found' });
    }

    res.status(200).json({ success: true, message: 'Incident deleted' });
  } catch (err) {
    next(err);
  }
};