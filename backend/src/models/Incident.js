import mongoose from 'mongoose';

const SLA_HOURS = {
  Critical: 2,
  High: 6,
  Medium: 24,
  Low: 72,
};

const timelineSchema = new mongoose.Schema({
  action: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
});

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Incident title is required'],
      trim: true,
      minlength: [5, 'Title must be at least 5 characters'],
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    service: {
      type: String,
      required: [true, 'Affected service is required'],
      enum: ['Compute Engine', 'Object Storage', 'Auth Gateway', 'Database Cluster', 'API Edge'],
    },
    severity: {
      type: String,
      required: true,
      enum: ['Critical', 'High', 'Medium', 'Low'],
      default: 'Medium',
    },
    status: {
      type: String,
      enum: ['Open', 'Investigating', 'Resolved'],
      default: 'Open',
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    slaDeadline: {
      type: Date,
    },
    timeline: [timelineSchema],
  },
  { timestamps: true }
);

// Automatically compute SLA deadline and initial audit log on creation only
incidentSchema.pre('save', function () {
  if (this.isNew) {
    const hours = SLA_HOURS[this.severity] || 24;
    this.slaDeadline = new Date(Date.now() + hours * 60 * 60 * 1000);
    this.timeline.push({ action: `Incident created with ${this.severity} severity` });
  }
});
export default mongoose.model('Incident', incidentSchema);
