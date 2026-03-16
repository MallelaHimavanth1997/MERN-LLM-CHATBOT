const express = require('express');
const router = express.Router();
const mockAI = require('../mockAI');

// Store chat history in memory (in production, use MongoDB)
let chatHistory = [];

// GET - Retrieve chat history
router.get('/history', (req, res) => {
  try {
    res.json({
      success: true,
      messages: chatHistory,
      count: chatHistory.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve chat history'
    });
  }
});

// POST - Send message and get AI response
router.post('/message', async (req, res) => {
  try {
    const { message, userId = 'anonymous' } = req.body;

    // Validation
    if (!message || message.trim() === '') {
      return res.status(400).json({
        success: false,
        error: 'Message cannot be empty'
      });
    }

    // Store user message
    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: message,
      timestamp: new Date().toISOString(),
      userId
    };
    chatHistory.push(userMessage);

    // Get AI response from mock AI
    const aiResponseData = await mockAI.generateResponse(message);

    // Store AI response
    const aiMessage = {
      id: Date.now() + 1,
      role: 'assistant',
      content: aiResponseData.response,
      timestamp: aiResponseData.timestamp,
      intent: aiResponseData.intent,
      model: aiResponseData.model
    };
    chatHistory.push(aiMessage);

    // Return the conversation
    res.json({
      success: true,
      userMessage,
      aiMessage,
      conversationLength: chatHistory.length
    });

  } catch (error) {
    console.error('Error processing message:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process message',
      details: error.message
    });
  }
});

// DELETE - Clear chat history
router.delete('/history', (req, res) => {
  try {
    const previousCount = chatHistory.length;
    chatHistory = [];
    res.json({
      success: true,
      message: 'Chat history cleared',
      deletedCount: previousCount
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to clear chat history'
    });
  }
});

// GET - Health check for chat service
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Chat service is running',
    messageCount: chatHistory.length,
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
