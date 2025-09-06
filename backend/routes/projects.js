import express from 'express';
import { 
  createProject, 
  getAllProjects, 
  getProjectById, 
  updateProject, 
  deleteProject,
  getUserProjects,
  addProjectMember,
  removeProjectMember
} from '../controllers/projectController.js';
import { 
  validateProjectCreation, 
  validateProjectUpdate, 
  validateId, 
  validateProjectId 
} from '../middleware/validation.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Create new project
router.post('/', validateProjectCreation, createProject);

// Get all projects
router.get('/', getAllProjects);

// Get user's projects
router.get('/my-projects', getUserProjects);

// Get project by ID
router.get('/:id', validateId, getProjectById);

// Update project
router.put('/:id', validateId, validateProjectUpdate, updateProject);

// Delete project
router.delete('/:id', validateId, deleteProject);

// Add member to project
router.post('/:projectId/members', validateProjectId, addProjectMember);

// Remove member from project
router.delete('/:projectId/members/:userId', validateProjectId, removeProjectMember);

export default router;

