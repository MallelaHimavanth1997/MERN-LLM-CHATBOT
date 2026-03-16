import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// API service for chatbot
const chatService = {
  // Send a message to the chatbot
  sendMessage: async (message, userId = 'anonymous') => {
    try {
      const response = await axios.post(`${API_BASE_URL}/chat/message`, {
        message,
        userId
      });
      return response.data;
    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  },

  // Get chat history
  getChatHistory: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/chat/history`);
      return response.data;
    } catch (error) {
      console.error('Error fetching chat history:', error);
      throw error;
    }
  },

  // Clear chat history
  clearChatHistory: async () => {
    try {
      const response = await axios.delete(`${API_BASE_URL}/chat/history`);
      return response.data;
    } catch (error) {
      console.error('Error clearing chat history:', error);
      throw error;
    }
  },

  // Check service health
  checkHealth: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/chat/health`);
      return response.data;
    } catch (error) {
      console.error('Error checking health:', error);
      throw error;
    }
  }
};

export default chatService;
