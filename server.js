require('dotenv').config();
const http = require('http');
const express = require('express');
const cors = require('cors');
const { Server } = require('socket.io');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const tripRoutes = require('./routes/tripRoutes');
const messageRoutes = require('./routes/messageRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const friendRoutes = require('./routes/friendRoutes');
const authMiddleware = require('./middleware/authMiddleware');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    methods: ['GET', 'POST'],
  },
});

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes());
app.use('/api/users', authMiddleware, userRoutes());
app.use('/api/trips', authMiddleware, tripRoutes());
app.use('/api/messages', authMiddleware, messageRoutes());
app.use('/api/notifications', authMiddleware, notificationRoutes());
app.use('/api/friends', authMiddleware, friendRoutes());

io.on('connection', (socket) => {
  socket.on('join_room', (room) => {
    socket.join(room);
  });

  socket.on('send_message', (payload) => {
    io.to(payload.room).emit('receive_message', payload);
  });

  socket.on('disconnect', () => {
    // client disconnected
  });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`Sebar backend berjalan di http://localhost:${PORT}`);
});
