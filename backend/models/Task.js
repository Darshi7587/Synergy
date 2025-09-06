import pool from '../config/database.js';

export class Task {
  static async create(taskData) {
    const { 
      title, 
      description, 
      status = 'todo', 
      priority = 'medium', 
      project_id, 
      assigned_to, 
      created_by, 
      due_date 
    } = taskData;
    
    const [result] = await pool.execute(
      'INSERT INTO tasks (title, description, status, priority, project_id, assigned_to, created_by, due_date) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [title, description, status, priority, project_id, assigned_to, created_by, due_date]
    );
    
    return result.insertId;
  }

  static async getByProjectId(projectId) {
    const [rows] = await pool.execute(`
      SELECT t.*, 
             u1.name as assigned_to_name, 
             u2.name as created_by_name 
      FROM tasks t 
      LEFT JOIN users u1 ON t.assigned_to = u1.id 
      LEFT JOIN users u2 ON t.created_by = u2.id 
      WHERE t.project_id = ?
      ORDER BY t.created_at DESC
    `, [projectId]);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.execute(`
      SELECT t.*, 
             u1.name as assigned_to_name, 
             u2.name as created_by_name,
             p.name as project_name
      FROM tasks t 
      LEFT JOIN users u1 ON t.assigned_to = u1.id 
      LEFT JOIN users u2 ON t.created_by = u2.id 
      LEFT JOIN projects p ON t.project_id = p.id
      WHERE t.id = ?
    `, [id]);
    return rows[0];
  }

  static async updateStatus(id, status) {
    const [result] = await pool.execute(
      'UPDATE tasks SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [status, id]
    );
    return result.affectedRows > 0;
  }

  static async update(id, taskData) {
    const { 
      title, 
      description, 
      status, 
      priority, 
      assigned_to, 
      due_date 
    } = taskData;
    
    const [result] = await pool.execute(
      'UPDATE tasks SET title = ?, description = ?, status = ?, priority = ?, assigned_to = ?, due_date = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [title, description, status, priority, assigned_to, due_date, id]
    );
    return result.affectedRows > 0;
  }

  static async delete(id) {
    const [result] = await pool.execute(
      'DELETE FROM tasks WHERE id = ?',
      [id]
    );
    return result.affectedRows > 0;
  }

  static async getByUserId(userId) {
    const [rows] = await pool.execute(`
      SELECT t.*, 
             u1.name as assigned_to_name, 
             u2.name as created_by_name,
             p.name as project_name
      FROM tasks t 
      LEFT JOIN users u1 ON t.assigned_to = u1.id 
      LEFT JOIN users u2 ON t.created_by = u2.id 
      LEFT JOIN projects p ON t.project_id = p.id
      WHERE t.assigned_to = ? OR t.created_by = ?
      ORDER BY t.created_at DESC
    `, [userId, userId]);
    return rows;
  }

  static async getAll() {
    const [rows] = await pool.execute(`
      SELECT t.*, 
             u1.name as assigned_to_name, 
             u2.name as created_by_name,
             p.name as project_name
      FROM tasks t 
      LEFT JOIN users u1 ON t.assigned_to = u1.id 
      LEFT JOIN users u2 ON t.created_by = u2.id 
      LEFT JOIN projects p ON t.project_id = p.id
      ORDER BY t.created_at DESC
    `);
    return rows;
  }
}

