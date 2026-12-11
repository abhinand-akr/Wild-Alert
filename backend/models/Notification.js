import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    targetCity: { type: String, default: 'All' }, // 'Kannur', 'Iritty', 'Aralam', 'Mattannur', 'All'
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    isEmergencyAlert: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model('Notification', notificationSchema);
