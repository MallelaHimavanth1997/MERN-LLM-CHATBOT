# MERN LLM Chatbot with Mock AI

A full-stack chatbot application built with the MERN stack (MongoDB, Express, React, Node.js) that uses a **Mock AI** service instead of requiring API keys or credits. Perfect for learning and development!

## 🌟 Features

- **User Authentication**: Register and login functionality with protected routes
- **No API Keys Required**: Uses a mock AI service that simulates LLM responses
- **Real-time Chat Interface**: Beautiful, responsive chat UI
- **Intent Recognition**: Mock AI analyzes user intent and responds accordingly
- **Chat History**: Stores conversation history (in-memory)
- **RESTful API**: Clean API architecture
- **Modern UI**: Gradient design with smooth animations
- **Protected Routes**: Only authenticated users can access the chat
- **Error Handling**: Robust error handling throughout

## 📋 Prerequisites

Before you begin, ensure you have installed:
- **Node.js** (v14 or higher)
- **npm** or **yarn**

## 🚀 Installation & Setup

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 2: Install Frontend Dependencies

```bash
cd frontend
npm install
```

## ▶️ Running the Application

### Option 1: Run Manually (Recommended for learning)

#### 1. Start the Backend Server

Open a terminal and run:

```bash
cd backend
npm start
```

You should see:
```
🚀 Server is running on port 5000
📡 API available at http://localhost:5000
💬 Chat endpoint: http://localhost:5000/api/chat/message
📊 Mock AI is ready to respond!
```

#### 2. Start the Frontend (in a new terminal)

Open a new terminal and run:

```bash
cd frontend
npm start
```

The React app will open automatically at `http://localhost:3000`

### Option 2: Run with Development Mode

For backend with auto-restart on changes:

```bash
cd backend
npm run dev
```

## 🎯 How to Use

1. Open your browser to `http://localhost:3000`
2. **Register a new account:**
   - Click "Register here" on the login page
   - Enter username (min 3 characters), email, and password (min 6 characters)
   - Click "Register"
3. **Login:**
   - Enter your username and password
   - Click "Login"
4. **Start chatting:**
   - Type a message in the input box
   - Press "Send" or hit Enter
   - Watch the Mock AI respond!
5. **Logout:**
   - Click the "Logout" button in the top right

### Try These Example Prompts:

- "Hello!" - Greeting responses
- "What is programming?" - Programming information
- "Help me" - Get assistance info
- "Can you help with math?" - Math-related responses
- "Tell me about JavaScript" - Programming concepts

## 📁 Project Structure

```
MERN LLM CHATBOT/
│
├── backend/
│   ├── models/
│   │   └── User.js          # User model schema
│   ├── routes/
│   │   ├── auth.js          # Authentication routes
│   │   └── chat.js          # Chat API routes
│   ├── mockAI.js            # Mock AI service
│   ├── server.js            # Express server
│   ├── package.json
│   └── .env                 # Environment variables
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Auth.css     # Auth page styles
    │   │   ├── Chat.css     # Chat page styles
    │   │   ├── Chat.js      # Chat component
    │   │   ├── Login.js     # Login component
    │   │   └── Register.js  # Register component
    │   ├── services/
    │   │   ├── api.js       # Chat API service
    │   │   └── authService.js # Auth API service
    │   ├── App.js           # Main React component with routing
    │   ├── App.css          # Global styles
    │   └── index.js         # Entry point
    └── package.json
```

## 🔌 API Endpoints

### Authentication Endpoints

#### POST `/api/auth/register`
Register a new user
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "securepass123"
}
```

#### POST `/api/auth/login`
Login user
```json
{
  "username": "johndoe",
  "password": "securepass123"
}
```

#### GET `/api/auth/users`
Get all users (for debugging)

### Chat Endpoints

#### POST `/api/chat/message`
Send a message to the chatbot
```json
{
  "message": "Hello!",
  "userId": "johndoe"
}
```

#### GET `/api/chat/history`
Retrieve chat history

#### DELETE `/api/chat/history`
Clear chat history

#### GET `/api/chat/health`
Check service health

## 🛠️ Customizing the Mock AI

The Mock AI is located in `backend/mockAI.js`. You can:

1. **Add new response categories**:
```javascript
this.responses = {
  greeting: [...],
  help: [...],
  yourNewCategory: [
    "Your custom response here"
  ]
};
```

2. **Add new intent patterns**:
```javascript
if (lowerMessage.match(/\b(your|keywords|here)\b/)) {
  return 'yourNewCategory';
}
```

3. **Adjust response delay** (simulates processing time):
```javascript
async delay(ms = 500) {  // Change 500 to any value
  return new Promise(resolve => setTimeout(resolve, ms));
}
```

## 🎨 Customizing the UI

The styles are in `frontend/src/App.css`. You can easily customize:

- **Colors**: Change the gradient colors in `.App` background
- **Chat bubble colors**: Modify `.user-message` and `.assistant-message`
- **Animations**: Adjust the `@keyframes` rules
- **Layout**: Change dimensions in `.chat-container`

## 🔄 Adding MongoDB (Optional)

Currently, the app stores chat history in memory. To add MongoDB:

1. Install MongoDB locally or use MongoDB Atlas
2. Update the connection in `backend/server.js`
3. Create a Message model in `backend/models/Message.js`
4. Update `backend/routes/chat.js` to save to database

## 🐛 Troubleshooting

### Backend won't start
- Check if port 5000 is available
- Verify Node.js is installed: `node --version`
- Delete `node_modules` and run `npm install` again

### Frontend won't start
- Check if port 3000 is available
- Clear cache: `npm cache clean --force`
- Delete `node_modules` and run `npm install` again

### "Failed to connect" error
- Ensure backend is running on port 5000
- Check if `http://localhost:5000/health` returns OK
- Verify CORS is enabled in backend

### Chat not responding
- Open browser console (F12) for error messages
- Check backend terminal for errors
- Verify all dependencies are installed

## 📚 Learning Resources

This project covers:
- **Backend**: Express.js, RESTful API design, middleware
- **Frontend**: React hooks (useState, useEffect, useRef), API integration
- **Full Stack**: Client-server communication, CORS, error handling

## 🎓 For Students

This project is perfect for:
- Learning MERN stack development
- Understanding API integration
- Practicing React component design
- Building portfolio projects
- Understanding chatbot architecture

## 🚀 Next Steps

Want to enhance your chatbot? Try:

1. **Add real LLM API**: Integrate OpenAI, Anthropic, or other APIs
2. **User Authentication**: Add login/signup functionality
3. **MongoDB Integration**: Persistent chat history
4. **Message Formatting**: Support for markdown, code blocks
5. **File Upload**: Allow users to upload images/files
6. **Voice Input**: Add speech-to-text functionality
7. **Multi-user Support**: Different chat sessions per user
8. **Export Chat**: Download conversation history

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork, modify, and use this project for your learning!

## 📧 Support

If you encounter issues:
1. Check the Troubleshooting section
2. Review the console logs (both browser and terminal)
3. Verify all dependencies are installed
4. Make sure both frontend and backend are running

---

**Happy Coding!** 🎉

Built with ❤️ for educational purposes
