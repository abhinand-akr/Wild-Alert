import express from 'express';
import { getNotifications, sendNotification, broadcastNotification } from '../controllers/notificationController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getNotifications);
router.post('/', protect, adminOnly, sendNotification);
router.post('/broadcast', protect, adminOnly, broadcastNotification);

export default router;
