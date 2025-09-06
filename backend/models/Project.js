import pool from '../config/database.js';

export class Project {
  static async create(projectData) {
    const { name, description, status = 'planning', start_date, end_date, created_by } = projectData;
    
    const [result] = await pool.execute(
      'INSERT INTO projects (name, description, status, start_date, end_date, created_by) VALUES (?, ?, ?, ?, ?, ?)',
      [name, description, status, start_date, end_date, created_by]
    );
    
    return result.insertId;
  }

  static async getAll() {
    const [rows] = await pool.execute(`
      SELECT p.*, u.name as created_by_name 
      FROM projects p 
      LEFT JOIN users u ON p.created_by = u.id 
      ORDER BY p.created_at DESC
    `);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.execute(`
      SELECT p.*, u.name as created_by_name 
      FROM projects p 
      LEFT JOIN users u ON p.created_by = u.id 
      WHERE p.id = ?
    `, [id]);
    return rows[0];
  }

  static async update(id, projectData) {
    const { name, description, status, start_date, end_date } = projectData;
    const [result] = await pool.execute(
      'UPDATE projects SET name = ?, description = ?, status = ?, start_date = ?, end_date = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [name, description, status, start_date, end_date, id]
    );
    return result.affectedRows > 0;
  }

  static async delete(id) {
    const [result] = await pool.execute(
      'DELETE FROM projects WHERE id = ?',
      [id]
    );
    return result.affectedRows > 0;
  }

  static async getByUserId(userId) {
    const [rows] = await pool.execute(`
      SELECT DISTINCT p.*, u.name as created_by_name 
      FROM projects p 
      LEFT JOIN users u ON p.created_by = u.id 
      LEFT JOIN project_members pm ON p.id = pm.project_id 
      WHERE p.created_by = ? OR pm.user_id = ?
      ORDER BY p.created_at DESC
    `, [userId, userId]);
    return rows;
  }

  static async addMember(projectId, userId, role = 'member') {
    const [result] = await pool.execute(
      'INSERT INTO project_members (project_id, user_id, role) VALUES (?, ?, ?)',
      [projectId, userId, role]
    );
    return result.insertId;
  }

  static async removeMember(projectId, userId) {
    const [result] = await pool.execute(
      'DELETE FROM project_members WHERE project_id = ? AND user_id = ?',
      [projectId, userId]
    );
    return result.affectedRows > 0;
  }

  static async getMembers(projectId) {
    const [rows] = await pool.execute(`
      SELECT u.id, u.name, u.email, pm.role, pm.joined_at 
      FROM project_members pm 
      JOIN users u ON pm.user_id = u.id 
      WHERE pm.project_id = ?
      ORDER BY pm.joined_at ASC
    `, [projectId]);
    return rows;
  }
}

