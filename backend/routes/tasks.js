import express from 'express';
import { 
  createTask, 
  getTasksByProject, 
  getTaskById, 
  updateTaskStatus, 
  updateTask, 
  deleteTask,
  getUserTasks,
  getAllTasks
} from '../controllers/taskController.js';
import { 
  validateTaskCreation, 
  validateTaskUpdate, 
  validateTaskStatusUpdate, 
  validateId, 
  validateProjectId 
} from '../middleware/validation.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Create new task
router.post('/', validateTaskCreation, createTask);

// Get all tasks
router.get('/', getAllTasks);

// Get user's tasks
router.get('/my-tasks', getUserTasks);

// Get tasks by project
router.get('/project/:projectId', validateProjectId, getTasksByProject);

// Get task by ID
router.get('/:id', validateId, getTaskById);

// Update task status
router.patch('/:id/status', validateId, validateTaskStatusUpdate, updateTaskStatus);

// Update task
router.put('/:id', validateId, validateTaskUpdate, updateTask);

// Delete task
router.delete('/:id', validateId, deleteTask);

export default router;

