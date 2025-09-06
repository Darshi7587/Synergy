import React, { useState } from 'react';

export const Team = ({ onNavigate, onLogout, currentUser }) => {
  const [activeTab, setActiveTab] = useState('All Members (8)');

  const teamMembers = [
    {
      id: 1,
      name: 'Alice Johnson',
      role: 'Frontend Developer',
      email: 'alice.johnson@company.com',
      phone: '+1 (555) 123-4567',
      location: 'New York, NY',
      joinedDate: 'Joined Jan 2023',
      status: 'Active',
      department: 'Engineering',
      level: 'Senior',
      initials: 'AJ',
      backgroundColor: 'bg-purple-600',
      activeProjects: 2,
      completedTasks: 45
    },
    {
      id: 2,
      name: 'Bob Smith',
      role: 'Backend Developer',
      email: 'bob.smith@company.com',
      phone: '+1 (555) 234-5678',
      location: 'San Francisco, CA',
      joinedDate: 'Joined Mar 2023',
      status: 'Active',
      department: 'Engineering',
      level: 'Mid-level',
      initials: 'BS',
      backgroundColor: 'bg-blue-600',
      activeProjects: 2,
      completedTasks: 38
    },
    {
      id: 3,
      name: 'Carol Wilson',
      role: 'UX Designer',
      email: 'carol.wilson@company.com',
      phone: '+1 (555) 345-6789',
      location: 'Austin, TX',
      joinedDate: 'Joined Feb 2023',
      status: 'Active',
      department: 'Design',
      level: 'Senior',
      initials: 'CW',
      backgroundColor: 'bg-pink-600',
      activeProjects: 1,
      completedTasks: 52
    },
    {
      id: 4,
      name: 'David Lee',
      role: 'DevOps Engineer',
      email: 'david.lee@company.com',
      phone: '+1 (555) 456-7890',
      location: 'Seattle, WA',
      joinedDate: 'Joined Apr 2023',
      status: 'Active',
      department: 'Engineering',
      level: 'Senior',
      initials: 'DL',
      backgroundColor: 'bg-indigo-600',
      activeProjects: 3,
      completedTasks: 31
    },
    {
      id: 5,
      name: 'Emma Davis',
      role: 'Product Manager',
      email: 'emma.davis@company.com',
      phone: '+1 (555) 567-8901',
      location: 'Chicago, IL',
      joinedDate: 'Joined May 2023',
      status: 'Active',
      department: 'Product',
      level: 'Manager',
      initials: 'ED',
      backgroundColor: 'bg-purple-600',
      activeProjects: 4,
      completedTasks: 67
    },
    {
      id: 6,
      name: 'Grace Taylor',
      role: 'UI Designer',
      email: 'grace.taylor@company.com',
      phone: '+1 (555) 678-9012',
      location: 'Boston, MA',
      joinedDate: 'Joined Jun 2023',
      status: 'Active',
      department: 'Design',
      level: 'Mid-level',
      initials: 'GT',
      backgroundColor: 'bg-pink-600',
      activeProjects: 1,
      completedTasks: 29
    }
  ];

  const getFilteredMembers = () => {
    if (activeTab === 'All Members (8)') return teamMembers;
    if (activeTab === 'Active (7)') return teamMembers.filter(member => member.status === 'Active');
    if (activeTab === 'On Leave (1)') return [];
    return teamMembers;
  };

  const handleViewProfile = (member) => {
    console.log('View profile:', member.name);
    alert(`Viewing profile for ${member.name}`);
  };

  const handleSendMessage = (member) => {
    console.log('Send message to:', member.name);
    alert(`Sending message to ${member.name}`);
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
          <div 
            onClick={() => onNavigate('tasks')}
            className="flex items-center space-x-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
            </svg>
            <span className="text-sm font-medium">Tasks</span>
          </div>
          <div className="flex items-center space-x-3 px-3 py-2 bg-indigo-50 text-indigo-700 rounded-lg">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 6a3 3 0 11-6 0 3 3 0 01 6 0zM17 6a3 3 0 11-6 0 3 3 0 01 6 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 11 5 5v1H1v-1a5 5 0 01 5-5z"/>
            </svg>
            <span className="text-sm font-medium">Team</span>
          </div>
          <div 
            onClick={() => onNavigate('settings')}
            className="flex items-center space-x-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer"
          >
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
              <h1 className="text-2xl font-semibold text-gray-900">Team</h1>
              <p className="text-gray-500 mt-1">Manage your team and view member details</p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Welcome, {currentUser ? currentUser.split('@')[0] : 'User'}
              </span>
              <button
                onClick={onLogout}
                className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Tabs */}
          <div className="mb-6">
            <div className="flex space-x-6 border-b">
              {['All Members (8)', 'Active (7)', 'On Leave (1)'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3 px-1 font-medium transition-colors ${
                    activeTab === tab
                      ? 'text-gray-900 border-b-2 border-gray-900'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Team Members Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredMembers().map((member) => (
              <div key={member.id} className="bg-white rounded-xl border border-gray-200 p-6">
                {/* Header with Avatar and Menu */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 ${member.backgroundColor} rounded-full flex items-center justify-center`}>
                    <span className="text-white font-bold">{member.initials}</span>
                  </div>
                  <button className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"/>
                    </svg>
                  </button>
                </div>

                {/* Member Info */}
                <div className="mb-4">
                  <h3 className="font-semibold text-gray-900 text-lg mb-1">{member.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{member.role}</p>
                  
                  {/* Status Badge */}
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mb-3">
                    {member.status}
                  </span>

                  {/* Department and Level Tags */}
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700">
                      {member.department}
                    </span>
                    <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700">
                      {member.level}
                    </span>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-2 mb-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                    </svg>
                    {member.email}
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                    </svg>
                    {member.phone}
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                    </svg>
                    {member.location}
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
                    </svg>
                    {member.joinedDate}
                  </div>
                </div>

                {/* Stats */}
                <div className="flex justify-between text-sm text-gray-600 mb-4">
                  <div className="text-center">
                    <div className="font-semibold text-gray-900">Active Projects</div>
                    <div className="font-bold text-lg">{member.activeProjects}</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-gray-900">Completed Tasks</div>
                    <div className="font-bold text-lg">{member.completedTasks}</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center space-x-3">
                  <button 
                    onClick={() => handleViewProfile(member)}
                    className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                  >
                    View Profile
                  </button>
                  <button 
                    onClick={() => handleSendMessage(member)}
                    className="p-2 text-gray-400 hover:text-gray-600 border border-gray-300 rounded-lg transition-colors"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
