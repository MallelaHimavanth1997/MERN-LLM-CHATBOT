import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Login from './components/Login';
import Register from './components/Register';
import Chat from './components/Chat';
import authService from './services/authService';

function App() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check if user is already logged in on mount
  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (isLoading) {
    return (
      <div className="App">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '100vh',
          color: 'white',
          fontSize: '1.5rem'
        }}>
          Loading...
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Default route */}
          <Route 
            path="/" 
            element={
              user ? <Navigate to="/chat" replace /> : <Navigate to="/login" replace />
            } 
          />

          {/* Login route */}
          <Route 
            path="/login" 
            element={
              user ? <Navigate to="/chat" replace /> : <Login onLogin={handleLogin} />
            } 
          />

          {/* Register route */}
          <Route 
            path="/register" 
            element={
              user ? <Navigate to="/chat" replace /> : <Register onLogin={handleLogin} />
            } 
          />

          {/* Protected chat route */}
          <Route 
            path="/chat" 
            element={
              user ? <Chat user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />
            } 
          />

          {/* Catch all - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
