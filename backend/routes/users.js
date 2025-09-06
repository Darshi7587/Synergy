import express from 'express';
import { 
  getAllUsers, 
  getUserById, 
  updateUser, 
  deleteUser 
} from '../controllers/userController.js';
import { 
  validateUserUpdate, 
  validateId 
} from '../middleware/validation.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Get all users (admin only)
router.get('/', requireAdmin, getAllUsers);

// Get user by ID
router.get('/:id', validateId, getUserById);

// Update user
router.put('/:id', validateId, validateUserUpdate, updateUser);

// Delete user (admin only)
router.delete('/:id', validateId, requireAdmin, deleteUser);

export default router;

