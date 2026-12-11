import express from 'express';
import { getMessages, sendMessage, getChatUsers, getChatWithUser } from '../controllers/chatController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/messages', protect, getMessages);
router.post('/messages', protect, sendMessage);
router.get('/users', protect, adminOnly, getChatUsers);
router.get('/:userId', protect, getChatWithUser);

export default router;
