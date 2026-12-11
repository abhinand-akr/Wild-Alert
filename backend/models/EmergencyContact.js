import mongoose from 'mongoose';

const emergencyContactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    department: { type: String, required: true }, // e.g., Forest Department, Rapid Response, Rescue Team
    phone: { type: String, required: true },
    city: { type: String, required: true },
    address: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model('EmergencyContact', emergencyContactSchema);
