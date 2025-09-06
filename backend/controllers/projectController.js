import { Project } from '../models/Project.js';
import { validationResult } from 'express-validator';

export const createProject = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { name, description, status, start_date, end_date } = req.body;
    const created_by = req.user.userId;

    const projectId = await Project.create({
      name,
      description,
      status,
      start_date,
      end_date,
      created_by
    });

    // Add creator as project owner
    await Project.addMember(projectId, created_by, 'owner');

    const project = await Project.findById(projectId);

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: { project }
    });
  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.getAll();
    
    res.json({
      success: true,
      data: { projects },
      count: projects.length
    });
  } catch (error) {
    console.error('Get all projects error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const getProjectById = async (req, res) => {
  try {
    const { id } = req.params;
    const project = await Project.findById(id);
    
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    // Get project members
    const members = await Project.getMembers(id);

    res.json({
      success: true,
      data: { 
        project: {
          ...project,
          members
        }
      }
    });
  } catch (error) {
    console.error('Get project by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const updateProject = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { id } = req.params;
    const { name, description, status, start_date, end_date } = req.body;

    // Check if project exists
    const existingProject = await Project.findById(id);
    if (!existingProject) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    const updated = await Project.update(id, {
      name,
      description,
      status,
      start_date,
      end_date
    });
    
    if (!updated) {
      return res.status(400).json({
        success: false,
        message: 'Failed to update project'
      });
    }

    const updatedProject = await Project.findById(id);

    res.json({
      success: true,
      message: 'Project updated successfully',
      data: { project: updatedProject }
    });
  } catch (error) {
    console.error('Update project error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if project exists
    const existingProject = await Project.findById(id);
    if (!existingProject) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    const deleted = await Project.delete(id);
    
    if (!deleted) {
      return res.status(400).json({
        success: false,
        message: 'Failed to delete project'
      });
    }

    res.json({
      success: true,
      message: 'Project deleted successfully'
    });
  } catch (error) {
    console.error('Delete project error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const getUserProjects = async (req, res) => {
  try {
    const userId = req.user.userId;
    const projects = await Project.getByUserId(userId);
    
    res.json({
      success: true,
      data: { projects },
      count: projects.length
    });
  } catch (error) {
    console.error('Get user projects error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const addProjectMember = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { userId, role = 'member' } = req.body;

    // Check if project exists
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    const memberId = await Project.addMember(projectId, userId, role);

    res.status(201).json({
      success: true,
      message: 'Member added to project successfully',
      data: { memberId }
    });
  } catch (error) {
    console.error('Add project member error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

export const removeProjectMember = async (req, res) => {
  try {
    const { projectId, userId } = req.params;

    const removed = await Project.removeMember(projectId, userId);
    
    if (!removed) {
      return res.status(400).json({
        success: false,
        message: 'Failed to remove member from project'
      });
    }

    res.json({
      success: true,
      message: 'Member removed from project successfully'
    });
  } catch (error) {
    console.error('Remove project member error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

