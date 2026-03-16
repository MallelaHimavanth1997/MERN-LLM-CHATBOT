import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './Chat.css';
import chatService from '../services/api';
import authService from '../services/authService';

function Chat({ user, onLogout }) {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Load chat history on component mount
  useEffect(() => {
    loadChatHistory();
  }, []);

  const loadChatHistory = async () => {
    try {
      const response = await chatService.getChatHistory();
      if (response.success && response.messages) {
        setMessages(response.messages);
      }
    } catch (err) {
      console.error('Failed to load chat history:', err);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    
    if (!inputMessage.trim() || isLoading) return;

    const userMessageText = inputMessage.trim();
    setInputMessage('');
    setError(null);
    setIsLoading(true);

    try {
      const response = await chatService.sendMessage(userMessageText, user?.username);
      
      if (response.success) {
        setMessages([...messages, response.userMessage, response.aiMessage]);
      } else {
        setError('Failed to get response from chatbot');
      }
    } catch (err) {
      setError('Unable to connect to the server. Make sure the backend is running.');
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = async () => {
    if (window.confirm('Are you sure you want to clear the chat history?')) {
      try {
        await chatService.clearChatHistory();
        setMessages([]);
        setError(null);
      } catch (err) {
        setError('Failed to clear chat history');
        console.error('Error:', err);
      }
    }
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      authService.logout();
      onLogout();
      navigate('/login');
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="chat-page">
      <div className="chat-page-header">
        <div>
          <h1>🤖 MERN LLM Chatbot</h1>
          <p>Powered by Mock AI - No API Keys Required!</p>
        </div>
        <div className="user-info">
          <span className="welcome-text">Welcome, <strong>{user?.username || 'Guest'}</strong>!</span>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="chat-container">
        <div className="chat-header">
          <h2>Chat Assistant</h2>
          <button className="clear-btn" onClick={handleClearChat}>
            Clear Chat
          </button>
        </div>

        <div className="messages-container">
          {messages.length === 0 && !isLoading && (
            <div className="empty-state">
              <h3>👋 Welcome!</h3>
              <p>Start a conversation by typing a message below.</p>
              <p style={{ marginTop: '12px', fontSize: '0.9rem' }}>
                Try asking about programming, math, or just say hello!
              </p>
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`message ${message.role}-message`}
            >
              <div className="message-content">
                {message.content}
              </div>
              <div className="message-info">
                <span>{formatTimestamp(message.timestamp)}</span>
                {message.model && <span>• {message.model}</span>}
                {message.intent && <span>• {message.intent}</span>}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="message assistant-message">
              <div className="message-content">
                <div className="loading">
                  <div className="loading-dot"></div>
                  <div className="loading-dot"></div>
                  <div className="loading-dot"></div>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="error-message">
              ⚠️ {error}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="input-container">
          <form className="input-form" onSubmit={handleSendMessage}>
            <input
              type="text"
              className="message-input"
              placeholder="Type your message here..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              disabled={isLoading}
            />
            <button
              type="submit"
              className="send-btn"
              disabled={isLoading || !inputMessage.trim()}
            >
              {isLoading ? 'Sending...' : 'Send'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Chat;
