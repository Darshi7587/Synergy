import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard.jsx';
import { Projects } from './components/Projects.jsx';
import { Tasks } from './components/Tasks.jsx';
import { Team } from './components/Team.jsx';
import { Settings } from './components/Settings.jsx';
import { Login } from './components/Login.jsx';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleNavigation = (page) => {
    setCurrentPage(page);
  };

  const handleLogin = (userEmail) => {
    setIsLoggedIn(true);
    setCurrentUser(userEmail);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setCurrentPage('dashboard'); // Reset to dashboard on logout
  };

  // Show login page if not logged in
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="App">
      {currentPage === 'dashboard' && <Dashboard onNavigate={handleNavigation} onLogout={handleLogout} currentUser={currentUser} />}
      {currentPage === 'projects' && <Projects onNavigate={handleNavigation} onLogout={handleLogout} currentUser={currentUser} />}
      {currentPage === 'tasks' && <Tasks onNavigate={handleNavigation} onLogout={handleLogout} currentUser={currentUser} />}
      {currentPage === 'team' && <Team onNavigate={handleNavigation} onLogout={handleLogout} currentUser={currentUser} />}
      {currentPage === 'settings' && <Settings onNavigate={handleNavigation} onLogout={handleLogout} currentUser={currentUser} />}
    </div>
  );
}

export default App;
