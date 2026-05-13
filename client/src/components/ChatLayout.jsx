import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useSocket } from '../contexts/SocketContext';
import Sidebar from './Sidebar';
import ChatBox from './ChatBox';
import './ChatLayout.css';

const ChatLayout = ({ user, onLogout, setTheme }) => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showMenu, setShowMenu] = useState(false);
  const socket = useSocket();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem('chatToken');
        const { data } = await axios.get(
          `http://${window.location.hostname}:5000/api/users`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );
        setUsers(data);
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    };

    fetchUsers();
  }, []);

  useEffect(() => {
    if (!socket) return;

    socket.on('user_online', (userId) => {
      setUsers((prev) =>
        prev.map((u) =>
          u._id === userId ? { ...u, isOnline: true } : u
        )
      );
    });

    socket.on('user_offline', (userId) => {
      setUsers((prev) =>
        prev.map((u) =>
          u._id === userId ? { ...u, isOnline: false } : u
        )
      );
    });

    return () => {
      socket.off('user_online');
      socket.off('user_offline');
    };
  }, [socket]);

  return (
    <div className="chat-layout">

      {/* 3 Dot Menu */}
      <div
        style={{
          position: 'absolute',
          top: '40px',
          right: '60px',
          zIndex: 1000
        }}
      >
        <button
          onClick={() => setShowMenu(!showMenu)}
          style={{
            fontSize: '24px',
            background: 'transparent',
            border: 'none',
            color: 'white',
            cursor: 'pointer'
          }}
        >
          ⋮
        </button>

        {showMenu && (
          <div
            style={{
              background: 'white',
              padding: '10px',
              borderRadius: '10px',
              marginTop: '5px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px'
            }}
          >
            {/* Theme */}
            <select
              value={localStorage.getItem('theme') || 'dark'}
              onChange={(e) => setTheme(e.target.value)}
              style={{
                padding: '8px',
                borderRadius: '8px'
              }}
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="oceanBlue">Ocean Blue</option>
              <option value="sunsetOrange">Sunset Orange</option>
              <option value="forestGreen">Forest Green</option>
              <option value="purpleNight">Purple Night</option>
            </select>

            {/* Wallpaper */}
            <select
              onChange={(e) => {
                localStorage.setItem('wallpaper', e.target.value);
                window.location.reload();
              }}
              style={{
                padding: '8px',
                borderRadius: '8px'
              }}
            >
              <option value="linear-gradient(135deg, #0f172a, #1e293b)">
                Default Dark
              </option>

              <option value="linear-gradient(135deg, #ffffff, #f1f5f9)">
                Default White
              </option>

              <option value="url('https://images.unsplash.com/photo-1506744038136-46273834b3fb')">
                Nature
              </option>

              <option value="url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee')">
                Sky
              </option>

              <option value="url('https://images.unsplash.com/photo-1519125323398-675f0ddb6308')">
                Night
              </option>
            </select>

            {/* Logout */}
            <button
              onClick={onLogout}
              style={{
                padding: '8px',
                borderRadius: '8px',
                background: '#ef4444',
                color: 'white',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Logout
            </button>
          </div>
        )}
      </div>

      <Sidebar
        users={users}
        selectedUser={selectedUser}
        onSelectUser={setSelectedUser}
        onLogout={onLogout}
        currentUser={user}
      />

      {selectedUser ? (
        <ChatBox chatUser={selectedUser} currentUser={user} />
      ) : (
        <div className="empty-chat glass-panel">
          <h3>Select a user to start chatting</h3>
        </div>
      )}
    </div>
  );
};

export default ChatLayout;