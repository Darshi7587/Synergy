import React, { useState } from 'react';

export const Tasks = ({ onNavigate, onLogout, currentUser }) => {
  const [activeTab, setActiveTab] = useState('All Tasks (7)');
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All Priorities');
  const [assigneeFilter, setAssigneeFilter] = useState('All Assignees');

  const tasks = [
    {
      id: 1,
      title: 'Update user authentication flow',
      description: 'Implement OAuth 2.0 and improve security',
      priority: 'High',
      priorityColor: 'bg-red-100 text-red-800',
      dueDate: 'Dec 10',
      project: 'Website Redesign',
      projectColor: 'bg-gray-100 text-gray-700',
      status: 'To Do',
      subtasks: 3,
      comments: 2,
      assignee: 'AJ',
      assigneeColor: 'bg-purple-600',
      completed: false
    },
    {
      id: 2,
      title: 'Design mobile app wireframes',
      description: 'Create low-fidelity wireframes for key screens',
      priority: 'Medium',
      priorityColor: 'bg-orange-100 text-orange-800',
      dueDate: 'Dec 12',
      project: 'Mobile App',
      projectColor: 'bg-gray-100 text-gray-700',
      status: 'To Do',
      subtasks: 1,
      comments: 0,
      assignee: 'ED',
      assigneeColor: 'bg-blue-600',
      completed: false
    },
    {
      id: 3,
      title: 'Set up CI/CD pipeline',
      description: 'Configure automated testing and deployment',
      priority: 'Urgent',
      priorityColor: 'bg-red-100 text-red-800',
      dueDate: 'Dec 8',
      project: 'Website Redesign',
      projectColor: 'bg-gray-100 text-gray-700',
      status: 'In Progress',
      subtasks: 5,
      comments: 1,
      assignee: 'DL',
      assigneeColor: 'bg-indigo-600',
      completed: false
    },
    {
      id: 4,
      title: 'Database schema optimization',
      description: 'Optimize database queries and improve performance',
      priority: 'Low',
      priorityColor: 'bg-gray-100 text-gray-800',
      dueDate: 'Dec 15',
      project: 'API Integration',
      projectColor: 'bg-gray-100 text-gray-700',
      status: 'In Progress',
      subtasks: 2,
      comments: 3,
      assignee: 'BS',
      assigneeColor: 'bg-green-600',
      completed: false
    },
    {
      id: 5,
      title: 'User interface testing',
      description: 'Comprehensive UI/UX testing across devices',
      priority: 'High',
      priorityColor: 'bg-red-100 text-red-800',
      dueDate: 'Dec 14',
      project: 'Mobile App',
      projectColor: 'bg-green-100 text-green-800',
      status: 'Completed',
      subtasks: 4,
      comments: 1,
      assignee: 'CW',
      assigneeColor: 'bg-pink-600',
      completed: true
    },
    {
      id: 6,
      title: 'API documentation update',
      description: 'Update API docs with new endpoints',
      priority: 'Medium',
      priorityColor: 'bg-orange-100 text-orange-800',
      dueDate: 'Dec 16',
      project: 'Documentation',
      projectColor: 'bg-yellow-100 text-yellow-800',
      status: 'Completed',
      subtasks: 1,
      comments: 0,
      assignee: 'FM',
      assigneeColor: 'bg-indigo-600',
      completed: true
    },
    {
      id: 7,
      title: 'Performance monitoring setup',
      description: 'Implement monitoring and alerting system',
      priority: 'Medium',
      priorityColor: 'bg-orange-100 text-orange-800',
      dueDate: 'Dec 20',
      project: 'Infrastructure',
      projectColor: 'bg-gray-100 text-gray-800',
      status: 'To Do',
      subtasks: 3,
      comments: 2,
      assignee: 'ED',
      assigneeColor: 'bg-blue-600',
      completed: false
    }
  ];

  const getFilteredTasks = () => {
    let filtered = tasks;
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(task => 
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Filter by tab
    if (activeTab === 'To Do (3)') {
      filtered = filtered.filter(task => task.status === 'To Do');
    } else if (activeTab === 'In Progress (2)') {
      filtered = filtered.filter(task => task.status === 'In Progress');
    } else if (activeTab === 'Completed (2)') {
      filtered = filtered.filter(task => task.status === 'Completed');
    }
    
    return filtered;
  };

  const toggleTaskComplete = (taskId) => {
    console.log('Toggle task:', taskId);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-60 bg-white border-r border-gray-200 flex flex-col">
        {/* Logo */}
        <div className="px-6 py-4 flex items-center space-x-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">S</span>
          </div>
          <span className="font-semibold text-gray-900 text-lg">SynergySphere</span>
        </div>

        {/* New Project Button */}
        <div className="px-4 pb-4">
          <button className="w-full bg-indigo-600 text-white rounded-lg py-2.5 px-4 flex items-center justify-center space-x-2 hover:bg-indigo-700 transition-colors text-sm font-medium">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>New Project</span>
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-1">
          <div 
            onClick={() => onNavigate('dashboard')}
            className="flex items-center space-x-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
            </svg>
            <span className="text-sm font-medium">Dashboard</span>
          </div>
          <div 
            onClick={() => onNavigate('projects')}
            className="flex items-center space-x-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"/>
            </svg>
            <span className="text-sm font-medium">Projects</span>
          </div>
          <div className="flex items-center space-x-3 px-3 py-2 bg-indigo-50 text-indigo-700 rounded-lg">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
            </svg>
            <span className="text-sm font-medium">Tasks</span>
          </div>
          <div 
            onClick={() => onNavigate('team')}
            className="flex items-center space-x-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 6a3 3 0 11-6 0 3 3 0 01 6 0zM17 6a3 3 0 11-6 0 3 3 0 01 6 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 115 5v1H1v-1a5 5 0 015-5z"/>
            </svg>
            <span className="text-sm font-medium">Team</span>
          </div>
          <div className="flex items-center space-x-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd"/>
            </svg>
            <span className="text-sm font-medium">Settings</span>
          </div>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                <span className="text-white font-medium text-sm">
                  {currentUser ? currentUser.charAt(0).toUpperCase() : 'U'}
                </span>
              </div>
              <div>
                <div className="font-medium text-gray-800 text-sm">
                  {currentUser ? currentUser.split('@')[0] : 'User'}
                </div>
                <div className="text-xs text-gray-500">Logged In</div>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="text-gray-400 hover:text-red-600 transition-colors"
              title="Logout"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Tasks</h1>
              <p className="text-gray-500 mt-1">Manage and track all tasks across projects</p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"/>
                </svg>
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent w-72 text-sm"
                />
              </div>
              <select 
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option>All Priorities</option>
                <option>Urgent</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
              <select 
                value={assigneeFilter}
                onChange={(e) => setAssigneeFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option>All Assignees</option>
                <option>Alice Johnson</option>
                <option>Bob Smith</option>
                <option>Carol Wilson</option>
              </select>
              <button className="p-2.5 border border-gray-300 rounded-lg text-gray-400 hover:text-gray-600 hover:border-gray-400">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd"/>
                </svg>
              </button>
              <button className="bg-indigo-600 text-white rounded-lg py-2.5 px-4 flex items-center space-x-2 hover:bg-indigo-700 transition-colors text-sm font-medium">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>New Task</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                </div>
                <span className="text-2xl font-bold text-gray-900">7</span>
              </div>
              <div className="text-sm font-medium text-gray-500">Total Tasks</div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                </div>
                <span className="text-2xl font-bold text-gray-900">3</span>
              </div>
              <div className="text-sm font-medium text-gray-500">To Do</div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                </div>
                <span className="text-2xl font-bold text-gray-900">2</span>
              </div>
              <div className="text-sm font-medium text-gray-500">In Progress</div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-green-100 rounded-lg">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                </div>
                <span className="text-2xl font-bold text-gray-900">2</span>
              </div>
              <div className="text-sm font-medium text-gray-500">Completed</div>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="mb-6">
            <div className="flex space-x-6 border-b">
              {['All Tasks (7)', 'To Do (3)', 'In Progress (2)', 'Completed (2)'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveTab(filter)}
                  className={`pb-3 px-1 font-medium transition-colors ${
                    activeTab === filter
                      ? 'text-gray-900 border-b-2 border-gray-900'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Tasks List */}
          <div className="bg-white rounded-lg border border-gray-200">
            {getFilteredTasks().map((task, index) => (
              <div key={task.id} className={`p-6 ${index !== getFilteredTasks().length - 1 ? 'border-b border-gray-200' : ''}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="mt-1">
                      <input 
                        type="checkbox" 
                        checked={task.completed}
                        onChange={() => toggleTaskComplete(task.id)}
                        className="w-4 h-4 text-indigo-600 rounded border-gray-300" 
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-semibold text-gray-900">{task.title}</h3>
                        <span className={`text-xs font-medium px-2 py-1 rounded-full ${task.priorityColor}`}>
                          {task.priority}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-3">{task.description}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
                          </svg>
                          {task.dueDate}
                        </div>
                        <span className={`text-xs font-medium px-2 py-1 rounded-full ${task.projectColor}`}>
                          {task.project}
                        </span>
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" clipRule="evenodd"/>
                          </svg>
                          {task.subtasks}
                        </div>
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 13V5a2 2 0 00-2-2H4a2 2 0 00-2 2v8a2 2 0 002 2h3l3 3 3-3h3a2 2 0 002-2zM5 7a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1zm1 3a1 1 0 100 2h3a1 1 0 100-2H6z" clipRule="evenodd"/>
                          </svg>
                          {task.comments}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-medium ${task.assigneeColor}`}>
                      {task.assignee}
                    </div>
                    <button className="text-gray-400 hover:text-gray-600">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
