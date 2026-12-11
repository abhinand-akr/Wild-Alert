import express from 'express';
import { getConfig, updateConfig, getConfigByKey } from '../controllers/configController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getConfig);
router.post('/', protect, adminOnly, updateConfig);
router.get('/:key', protect, adminOnly, getConfigByKey);

export default router;
