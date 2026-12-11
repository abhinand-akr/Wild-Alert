import mongoose from 'mongoose';

const chatMessageSchema = new mongoose.Schema(
  {
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    senderName: { type: String, required: true },
    senderRole: { type: String, enum: ['user', 'admin'], required: true },
    receiverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // admin or specific user
    message: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model('ChatMessage', chatMessageSchema);
