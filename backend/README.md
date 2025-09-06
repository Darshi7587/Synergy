# Synergy Backend API

A comprehensive Node.js + Express.js backend API for the Synergy project management application with MySQL integration.

## 🚀 Features

- **User Management**: Registration, login, profile management
- **Project Management**: Create, update, delete projects with team members
- **Task Management**: Create, assign, and track tasks with status updates
- **Authentication**: JWT-based authentication with role-based access control
- **Database**: MySQL integration with connection pooling
- **Validation**: Comprehensive input validation using express-validator
- **Error Handling**: Global error handling with detailed error responses
- **CORS Support**: Configured for frontend integration

## 📁 Project Structure

```
backend/
├── config/
│   └── database.js          # Database configuration and connection
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── userController.js    # User management logic
│   ├── projectController.js # Project management logic
│   └── taskController.js    # Task management logic
├── middleware/
│   ├── auth.js              # Authentication middleware
│   └── validation.js        # Input validation middleware
├── models/
│   ├── User.js              # User data model
│   ├── Project.js           # Project data model
│   └── Task.js              # Task data model
├── routes/
│   ├── auth.js              # Authentication routes
│   ├── users.js             # User management routes
│   ├── projects.js          # Project management routes
│   └── tasks.js             # Task management routes
├── .env                     # Environment variables
├── package.json             # Dependencies and scripts
├── server.js                # Main server file
└── README.md                # This file
```

## 🛠️ Installation

### Prerequisites

- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### Setup Steps

1. **Clone and navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   # Copy the .env file and update the values
   cp .env .env.local
   ```
   
   Update the following values in `.env`:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=synergy_db
   DB_PORT=3306
   PORT=5000
   JWT_SECRET=your_super_secret_jwt_key_here
   FRONTEND_URL=http://localhost:5173
   ```

4. **Create MySQL database**
   ```sql
   CREATE DATABASE synergy_db;
   ```

5. **Start the server**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

## 🗄️ Database Schema

The API automatically creates the following tables:

### Users Table
- `id` (Primary Key)
- `name` (VARCHAR)
- `email` (VARCHAR, Unique)
- `password` (VARCHAR, Hashed)
- `role` (ENUM: 'admin', 'user')
- `created_at`, `updated_at` (TIMESTAMP)

### Projects Table
- `id` (Primary Key)
- `name` (VARCHAR)
- `description` (TEXT)
- `status` (ENUM: 'planning', 'active', 'on_hold', 'completed', 'cancelled')
- `start_date`, `end_date` (DATE)
- `created_by` (Foreign Key to Users)
- `created_at`, `updated_at` (TIMESTAMP)

### Tasks Table
- `id` (Primary Key)
- `title` (VARCHAR)
- `description` (TEXT)
- `status` (ENUM: 'todo', 'in_progress', 'review', 'done')
- `priority` (ENUM: 'low', 'medium', 'high', 'urgent')
- `project_id` (Foreign Key to Projects)
- `assigned_to` (Foreign Key to Users)
- `created_by` (Foreign Key to Users)
- `due_date` (DATE)
- `created_at`, `updated_at` (TIMESTAMP)

### Project Members Table
- `id` (Primary Key)
- `project_id` (Foreign Key to Projects)
- `user_id` (Foreign Key to Users)
- `role` (ENUM: 'owner', 'admin', 'member')
- `joined_at` (TIMESTAMP)

## 📚 API Endpoints

### Authentication (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/register` | Register new user | No |
| POST | `/login` | User login | No |
| GET | `/profile` | Get user profile | Yes |

### Users (`/api/users`)

| Method | Endpoint | Description | Auth Required | Admin Required |
|--------|----------|-------------|---------------|----------------|
| GET | `/` | Get all users | Yes | Yes |
| GET | `/:id` | Get user by ID | Yes | No |
| PUT | `/:id` | Update user | Yes | No |
| DELETE | `/:id` | Delete user | Yes | Yes |

### Projects (`/api/projects`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/` | Create new project | Yes |
| GET | `/` | Get all projects | Yes |
| GET | `/my-projects` | Get user's projects | Yes |
| GET | `/:id` | Get project by ID | Yes |
| PUT | `/:id` | Update project | Yes |
| DELETE | `/:id` | Delete project | Yes |
| POST | `/:projectId/members` | Add project member | Yes |
| DELETE | `/:projectId/members/:userId` | Remove project member | Yes |

### Tasks (`/api/tasks`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/` | Create new task | Yes |
| GET | `/` | Get all tasks | Yes |
| GET | `/my-tasks` | Get user's tasks | Yes |
| GET | `/project/:projectId` | Get tasks by project | Yes |
| GET | `/:id` | Get task by ID | Yes |
| PATCH | `/:id/status` | Update task status | Yes |
| PUT | `/:id` | Update task | Yes |
| DELETE | `/:id` | Delete task | Yes |

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```bash
Authorization: Bearer <your_jwt_token>
```

## 📝 Example API Usage

### 1. Register a new user
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "user"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### 3. Create a project
```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_jwt_token>" \
  -d '{
    "name": "My Project",
    "description": "A sample project",
    "status": "planning",
    "start_date": "2024-01-01",
    "end_date": "2024-12-31"
  }'
```

### 4. Create a task
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_jwt_token>" \
  -d '{
    "title": "Sample Task",
    "description": "A sample task description",
    "priority": "medium",
    "project_id": 1,
    "assigned_to": 1,
    "due_date": "2024-02-01"
  }'
```

### 5. Update task status
```bash
curl -X PATCH http://localhost:5000/api/tasks/1/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_jwt_token>" \
  -d '{
    "status": "in_progress"
  }'
```

## 🚦 Response Format

All API responses follow this format:

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    // Validation errors (if any)
  ]
}
```

## 🔧 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DB_HOST` | MySQL host | localhost |
| `DB_USER` | MySQL username | root |
| `DB_PASSWORD` | MySQL password | - |
| `DB_NAME` | Database name | synergy_db |
| `DB_PORT` | MySQL port | 3306 |
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment | development |
| `JWT_SECRET` | JWT secret key | - |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:5173 |

## 🧪 Testing

The API includes comprehensive error handling and validation. Test the endpoints using:

1. **Postman** - Import the API collection
2. **curl** - Use the examples above
3. **Frontend Integration** - Connect your React frontend

## 🚀 Deployment

### Production Checklist

1. Set `NODE_ENV=production`
2. Use a strong `JWT_SECRET`
3. Configure proper CORS origins
4. Set up SSL/HTTPS
5. Use environment-specific database credentials
6. Set up proper logging
7. Configure process manager (PM2)

### PM2 Configuration
```bash
npm install -g pm2
pm2 start server.js --name "synergy-api"
pm2 startup
pm2 save
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Check the API documentation
- Review the error messages
- Check the server logs
- Ensure database connectivity

## 🔄 Changelog

### v1.0.0
- Initial release
- User authentication and management
- Project management with team members
- Task management with status tracking
- MySQL database integration
- JWT authentication
- Input validation
- Error handling

