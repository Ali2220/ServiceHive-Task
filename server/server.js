const express = require('express');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const http = require('http');
const connectDB = require('./src/config/db');
const authRoutes = require('./src/routes/authRoutes');
const gigRoutes = require('./src/routes/gigRoutes');
const bidRoutes = require('./src/routes/bidRoutes');

dotenv.config();

connectDB();

const app = express();
const server = http.createServer(app);

// Initialize Socket.io
const io = require('./src/socket').init(server);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
}));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/gigs', gigRoutes);
app.use('/api/bids', bidRoutes);

// Socket.io Connection Logic
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  // User joins their personal room for notifications
  socket.on('join_room', (userId) => {
    if(userId) {
        socket.join(userId);
        console.log(`User ${userId} joined room ${userId}`);
    }
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected', socket.id);
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
