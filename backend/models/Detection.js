import mongoose from 'mongoose';

const detectionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    userName: { type: String },
    city: { type: String, required: true },
    videoUrl: { type: String, required: true },
    result: { type: String, required: true }, // e.g. "Elephant detected", "Bear detected", "notfound"
    isDangerous: { type: Boolean, default: false },
    confidence: { type: Number, default: 0 }, // Confidence score from ML model (0-1)
    allDetections: [{
      class_name: String,
      display_name: String,
      confidence: Number,
      frame_number: Number,
      is_dangerous: Boolean,
      bbox: [Number]
    }], // All detections from video analysis
    timestamp: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export default mongoose.model('Detection', detectionSchema);
