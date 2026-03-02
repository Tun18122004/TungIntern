// server.js
import express from 'express';
import http from 'http';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';
import mongoose from 'mongoose';
import logger from './middleware/logger.js';
import errorHandler from './middleware/error.js';
import notFound from './middleware/notFound.js';
import { Server } from 'socket.io';

// Import routes
import categoryRoutes from './routes/categories.js';
import userRoutes from './routes/user.js';
import postsRoutes from './routes/posts.js';
import commentRoutes from './routes/comment.js';
import saveRoutes from './routes/saves.js';
import reportRoutes from './routes/reports.js';
import messageRoutes from './routes/message.js';
import conversationRoutes from './routes/conversation.js';
import statisticsRoutes from './routes/statistics.js';

// Import model Message
import Message from './models/Message.js';

dotenv.config();

// MongoDB connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB connected');
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error);
    process.exit(1);
  }
};
connectDB();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
  },
});

// ===== Middleware =====
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ===== Routes =====
app.use('/api/categories', categoryRoutes);
app.use('/api/posts', postsRoutes);
app.use('/api/users', userRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/save', saveRoutes);
app.use('/api/report', reportRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/conversations', conversationRoutes);
app.use('/api/statistics', statisticsRoutes);

// ===== Socket.IO =====
io.on('connection', (socket) => {
  console.log('🔌 User connected:', socket.id);

  // Join room cho conversation
  socket.on('joinConversation', (conversationId) => {
    socket.join(conversationId);
    console.log(`User ${socket.id} joined conversation ${conversationId}`);
  });

  // Gửi tin nhắn
  socket.on('sendMessage', async (data) => {
      // Emit cho tất cả user trong room
      io.to(data.conversationId).emit('receiveMessage', data);
    
  });

  socket.on('disconnect', () => {
    console.log('❌ User disconnected:', socket.id);
  });
});

// ===== Error handler =====
app.use(notFound);
app.use(errorHandler);

// ===== Start server =====
const PORT = process.env.PORT || 8000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
