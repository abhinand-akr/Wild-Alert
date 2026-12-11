import express from 'express';
import {
  getEmergencyContacts,
  createEmergencyContact,
  updateEmergencyContact,
  deleteEmergencyContact
} from '../controllers/emergencyController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getEmergencyContacts);
router.post('/', protect, adminOnly, createEmergencyContact);
router.put('/:id', protect, adminOnly, updateEmergencyContact);
router.delete('/:id', protect, adminOnly, deleteEmergencyContact);

export default router;
