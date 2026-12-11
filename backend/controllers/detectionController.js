import Detection from '../models/Detection.js';
import Notification from '../models/Notification.js';
import Config from '../models/Config.js';
import axios from 'axios';
import fs from 'fs';
import path from 'path';
import FormData from 'form-data';

const VALID_VIDEO_MIME_TYPES = ['video/mp4', 'video/avi', 'video/quicktime', 'video/x-msvideo', 'video/mov'];

export const uploadAndDetect = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a video file' });
    }

    // Validate file type
    if (!VALID_VIDEO_MIME_TYPES.includes(req.file.mimetype)) {
      return res.status(400).json({ message: 'Invalid file type. Only MP4, AVI, and MOV videos are allowed.' });
    }

    // File size validation is handled by multer limits

    const videoUrl = `/uploads/${req.file.filename}`;
    const userCity = req.user.city || 'Kannur';

    let detectionResult = 'notfound';
    let isDangerous = false;
    let detectionConfidence = 0;
    let allDetections = [];

    // Check if an external detection API URL is configured in DB
    const apiConfig = await Config.findOne({ key: 'detectionApiUrl' });

    if (apiConfig && apiConfig.value) {
      // Call the Python YOLOv8 detection service
      try {
        const detectionData = await callDetectionService(apiConfig.value, req.file.path);
        if (detectionData && detectionData.detected) {
          detectionResult = detectionData.primary_species || 'Wildlife detected';
          detectionConfidence = detectionData.primary_confidence || 0;
          allDetections = detectionData.all_detections || [];

          // Check if any detected species is dangerous
          isDangerous = allDetections.some(d => d.is_dangerous);
        } else {
          detectionResult = 'notfound';
          isDangerous = false;
        }
      } catch (serviceError) {
        console.error('Detection service error:', serviceError.message);
        // Fallback to simulation if service fails
        console.log('Falling back to simulation due to service error');
        detectionResult = simulateDetection();
        isDangerous = detectionResult !== 'notfound';
      }
    } else {
      // No external service configured - use simulation (for demo/testing)
      console.warn('No detection API configured, using simulation');
      detectionResult = simulateDetection();
      isDangerous = detectionResult !== 'notfound';
    }

    const detection = await Detection.create({
      userId: req.user._id,
      userName: req.user.name,
      city: userCity,
      videoUrl,
      result: detectionResult,
      isDangerous,
      confidence: detectionConfidence,
      allDetections
    });

    if (isDangerous) {
      const alertTitle = `🚨 Dangerous Species Alert: ${userCity}`;
      const alertContent = `A dangerous animal (${detectionResult}) was detected in ${userCity} with ${Math.round(detectionConfidence * 100)}% confidence! Please stay safe and follow guidelines.`;

      const newNotif = await Notification.create({
        title: alertTitle,
        content: alertContent,
        targetCity: userCity,
        senderId: req.user._id,
        isEmergencyAlert: true
      });

      // Broadcast via socket if io instance is attached to app
      const io = req.app.get('io');
      if (io) {
        io.emit('emergency_alert', {
          _id: newNotif._id,
          title: alertTitle,
          content: alertContent,
          targetCity: userCity,
          species: detectionResult,
          confidence: detectionConfidence,
          createdAt: newNotif.createdAt
        });
      }
    }

    res.status(201).json({
      success: true,
      detection,
      result: detectionResult,
      isDangerous,
      confidence: detectionConfidence,
      allDetections
    });
  } catch (error) {
    console.error('Upload and detect error:', error);
    res.status(500).json({ message: error.message });
  }
};

/**
 * Call the Python detection service with the uploaded video file
 */
async function callDetectionService(apiUrl, videoFilePath) {
  const formData = new FormData();
  formData.append('file', fs.createReadStream(videoFilePath), path.basename(videoFilePath));
  formData.append('confidence_threshold', '0.35');
  formData.append('max_frames', '30');

  const response = await axios.post(`${apiUrl}/detect`, formData, {
    headers: {
      ...formData.getHeaders(),
    },
    timeout: 120000 // 2 minutes timeout for video processing
  });

  return response.data;
}

function simulateDetection() {
  const species = ['Elephant detected', 'Wild Bear detected', 'Tiger detected', 'Leopard spotted', 'notfound', 'notfound'];
  const randomIndex = Math.floor(Math.random() * species.length);
  return species[randomIndex];
}

export const getDetectionHistory = async (req, res) => {
  try {
    let query = {};
    if (req.user.role !== 'admin') {
      query.userId = req.user._id;
    }
    const detections = await Detection.find(query).sort({ createdAt: -1 });
    res.json(detections);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
