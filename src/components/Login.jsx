import React, { useState } from 'react';

export const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Valid credentials - only these users can login
    const validCredentials = [
      { email: 'admin@synergysphere.com', password: 'admin123' },
      { email: 'user@synergysphere.com', password: 'user123' },
      { email: 'manager@synergysphere.com', password: 'manager123' }
    ];

    // Check if entered credentials match any valid credential
    const isValidUser = validCredentials.some(
      cred => cred.email === email && cred.password === password
    );

    if (!email || !password) {
      alert('Please fill in both email and password');
      return;
    }

    if (isValidUser) {
      onLogin(email); // Pass email to identify the logged-in user
    } else {
      alert('Invalid email or password. Please try again.');
      setPassword(''); // Clear password on failed attempt
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-indigo-600 mb-2">SynergySphere</h1>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-900 text-center mb-6">Log In</h2>
          
          {/* Valid Credentials Info */}
          <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="text-sm font-medium text-blue-800 mb-2">Valid Credentials:</h3>
            <div className="text-xs text-blue-700 space-y-1">
              <div>admin@synergysphere.com / admin123</div>
              <div>user@synergysphere.com / user123</div>
              <div>manager@synergysphere.com / manager123</div>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
                placeholder="Enter your email"
                required
              />
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
                placeholder="Enter your password"
                required
              />
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
            >
              Login
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <button className="text-indigo-600 hover:text-indigo-700 font-medium">
                Click here
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
