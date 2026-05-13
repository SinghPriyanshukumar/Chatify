import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Send, Smile } from 'lucide-react';
import EmojiPicker from 'emoji-picker-react';
import { useSocket } from '../contexts/SocketContext';
import './ChatLayout.css';

const ChatBox = ({ chatUser, currentUser }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const messagesEndRef = useRef(null);
  const socket = useSocket();

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const token = localStorage.getItem('chatToken');
        const { data } = await axios.get(
          `http://${window.location.hostname}:5000/api/messages/${chatUser._id}`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );
        setMessages(data);
      } catch (error) {
        console.error('Error fetching messages:', error);
      }
    };

    if (chatUser) {
      fetchMessages();
      setIsTyping(false);
    }
  }, [chatUser]);

  useEffect(() => {
    if (!socket) return;

    const handleReceive = (data) => {
      if (
        data.senderId === chatUser._id ||
        data.receiverId === chatUser._id
      ) {
        setMessages((prev) => [...prev, data]);
      }
    };

    const handleTyping = (data) => {
      if (data.senderId === chatUser._id) {
        setIsTyping(true);
        setTimeout(() => setIsTyping(false), 2000);
      }
    };

    socket.on('receive_message', handleReceive);
    socket.on('typing', handleTyping);

    return () => {
      socket.off('receive_message', handleReceive);
      socket.off('typing', handleTyping);
    };
  }, [socket, chatUser]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      const token = localStorage.getItem('chatToken');

      const { data } = await axios.post(
        `http://${window.location.hostname}:5000/api/messages`,
        {
          receiverId: chatUser._id,
          text: newMessage
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      socket.emit('send_message', data);
      setMessages((prev) => [...prev, data]);
      setNewMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const handleTypingEvent = () => {
    socket.emit('typing', {
      senderId: currentUser._id,
      receiverId: chatUser._id
    });
  };

  const onEmojiClick = (emojiData) => {
    setNewMessage((prev) => prev + emojiData.emoji);
  };

  return (
    <div
      className="chat-box glass-panel"
      style={{
        backgroundImage: localStorage.getItem('wallpaper') || 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Header */}
      <div className="chat-header">
        <div className="avatar secondary-bg">
          {chatUser.username.charAt(0).toUpperCase()}
        </div>

        <div className="chat-header-info">
          <h3>{chatUser.username}</h3>
          <span className="status-text">
            {chatUser.isOnline ? 'Online' : 'Offline'}
          </span>
        </div>
      </div>

      {/* Messages */}
      <div className="messages-container">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`message-wrapper ${
              msg.senderId === currentUser._id ? 'sent' : 'received'
            }`}
          >
            <div
              className={`message-bubble ${
                msg.senderId === currentUser._id
                  ? 'bg-gradient'
                  : 'bg-received'
              }`}
            >
              <p>{msg.text}</p>

              <span className="timestamp">
                {new Date(
                  msg.createdAt || new Date().toISOString()
                ).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="typing-indicator">
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form className="message-input-area" onSubmit={sendMessage}>
        {/* Emoji Button */}
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            onClick={() => setShowEmoji(!showEmoji)}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              marginRight: '10px'
            }}
          >
            <Smile size={22} />
          </button>

          {showEmoji && (
            <div
              style={{
                position: 'absolute',
                bottom: '50px',
                left: '0',
                zIndex: 1000
              }}
            >
              <EmojiPicker onEmojiClick={onEmojiClick} />
            </div>
          )}
        </div>

        <input
          type="text"
          placeholder="Type a message..."
          value={newMessage}
          onChange={(e) => {
            setNewMessage(e.target.value);
            handleTypingEvent();
          }}
        />

        <button
          type="submit"
          disabled={!newMessage.trim()}
          className="send-btn"
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};

export default ChatBox;