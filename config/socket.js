const { Server } = require('socket.io');

const initSocket = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: process.env.FRONTEND_URL || 'http://localhost:5173',
      methods: ['GET', 'POST']
    }
  });

  io.on('connection', (socket) => {
    socket.on('join-post', (postId) => socket.join(`post-${postId}`));
    socket.on('disconnect', () => {});
  });

  return io;
};

module.exports = initSocket;
