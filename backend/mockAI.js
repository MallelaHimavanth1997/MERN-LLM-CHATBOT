// Mock AI Service - Simulates LLM responses without needing API keys

class MockAI {
  constructor() {
    // Predefined responses for common queries
    this.responses = {
      greeting: [
        "Hello! I'm a mock AI assistant. How can I help you today?",
        "Hi there! I'm here to assist you. What would you like to know?",
        "Greetings! I'm a simulated AI chatbot. What can I do for you?"
      ],
      help: [
        "I can help you with various topics! Try asking me about:\n- Programming\n- General knowledge\n- Math problems\n- Or just chat with me!",
        "I'm here to assist! You can ask me questions about technology, science, or just have a conversation."
      ],
      programming: [
        "Programming is the art of telling computers what to do. There are many languages like Python, JavaScript, Java, and more!",
        "Here are some popular programming concepts:\n- Variables: Store data\n- Functions: Reusable code blocks\n- Loops: Repeat actions\n- Conditionals: Make decisions",
        "Learning to code? Start with fundamentals like data types, control structures, and problem-solving logic!"
      ],
      math: [
        "I can help with math! Try asking me to solve equations or explain concepts.",
        "Math is fundamental to computer science and many other fields. What specific math topic interests you?"
      ],
      default: [
        "That's an interesting question! As a mock AI, I can provide general responses. In a real implementation, I would use an actual LLM API.",
        "I'm a simulated AI assistant. While I can't provide deep insights, I'm here to demonstrate chatbot functionality!",
        "That's a great topic! A real AI would analyze your query deeply and provide detailed responses.",
        "Interesting question! In production, this would be powered by a real language model with vast knowledge."
      ]
    };
  }

  // Simulate processing delay like a real API
  async delay(ms = 500) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Analyze user message and determine intent
  analyzeIntent(message) {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.match(/\b(hello|hi|hey|greetings)\b/)) {
      return 'greeting';
    }
    if (lowerMessage.match(/\b(help|assist|what can you)\b/)) {
      return 'help';
    }
    if (lowerMessage.match(/\b(code|programming|program|javascript|python|java)\b/)) {
      return 'programming';
    }
    if (lowerMessage.match(/\b(math|calculate|equation|number)\b/)) {
      return 'math';
    }
    
    return 'default';
  }

  // Get random response from category
  getRandomResponse(category) {
    const responses = this.responses[category];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  // Main method to generate AI response
  async generateResponse(userMessage) {
    // Simulate API processing time
    await this.delay(800);

    // Analyze the user's intent
    const intent = this.analyzeIntent(userMessage);
    
    // Get appropriate response
    let response = this.getRandomResponse(intent);

    // Add some context awareness
    if (userMessage.includes('?')) {
      response = `Great question! ${response}`;
    }

    // Return response with metadata
    return {
      success: true,
      response: response,
      intent: intent,
      timestamp: new Date().toISOString(),
      model: 'Mock-AI-v1.0'
    };
  }

  // Generate a streaming-like response (simulated)
  async *generateStreamResponse(userMessage) {
    const intent = this.analyzeIntent(userMessage);
    const fullResponse = this.getRandomResponse(intent);
    
    // Split response into chunks
    const words = fullResponse.split(' ');
    
    for (const word of words) {
      await this.delay(50);
      yield word + ' ';
    }
  }
}

// Export singleton instance
module.exports = new MockAI();
