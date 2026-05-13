import React from 'react';
import { LogOut } from 'lucide-react';
import './ChatLayout.css';

const Sidebar = ({ users, selectedUser, onSelectUser, onLogout, currentUser }) => {
  return (
    <div className="sidebar glass-panel">
      <div className="sidebar-header">
        <button className="create-group-btn">
  Create Group
</button>
        <div className="user-profile">
          <div className="avatar bg-gradient">
            {currentUser?.username?.charAt(0).toUpperCase()}
          </div>
          <span className="current-username">{currentUser?.username}</span>
        </div>

        <button onClick={onLogout} className="logout-btn">
          <LogOut size={18} />
        </button>
      </div>

      <div className="users-list">
        {users.map(u => (
          <div
            key={u._id}
            className={`user-item ${selectedUser?._id === u._id ? 'active' : ''}`}
            onClick={() => onSelectUser(u)}
          >
            <div className="avatar-wrapper">
              <div className="avatar secondary-bg">
                {u.username.charAt(0).toUpperCase()}
              </div>

              <span className={`status-dot ${u.isOnline ? 'online' : 'offline'}`}></span>
            </div>

            <div className="user-info">
              <h4>{u.username}</h4>
              <p className="status-text">
                {u.isOnline ? 'Online' : 'Offline'}
              </p>
            </div>
          </div>
        ))}

        {users.length === 0 && (
          <div className="no-users">
            No other users available
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;