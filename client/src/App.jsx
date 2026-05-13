import React, { useState, useEffect } from 'react';
import { SocketProvider } from './contexts/SocketContext';
import Auth from './components/Auth';
import ChatLayout from './components/ChatLayout';
import './App.css';

function App() {
  const [user, setUser] = useState(null);

  const [theme, setTheme] = useState(
    localStorage.getItem('theme') || 'dark'
  );

  // Load saved user on refresh
  useEffect(() => {
    const storedUser = localStorage.getItem('chatUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Apply selected theme
  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('chatUser', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('chatToken');
    localStorage.removeItem('chatUser');
  };

  return (
    <div className="app-container">
      {user ? (
        <SocketProvider user={user}>
          <ChatLayout
            user={user}
            onLogout={handleLogout}
            setTheme={setTheme}
          />
        </SocketProvider>
      ) : (
        <Auth onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;