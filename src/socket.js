// Sets up Socket.io and defines event helpers.

function initSocket(server) {
  const io = require('socket.io')(server, {
    cors: { origin: process.env.CLIENT_ORIGIN || true, credentials: true }
  });

  io.on('connection', (socket) => {
    console.log('🔌 client connected', socket.id);
    socket.emit('hello', 'Socket.io is working!');
  });

  // Example: emit from elsewhere: io.emit('inventory:update', payload)
  return io;
}

module.exports = { initSocket };

// // src/socket.js
// let ioInstance = null;

// function initSocket(server) {
//   const io = require('socket.io')(server, {
//     cors: { origin: process.env.CLIENT_ORIGIN || '*', credentials: true }
//   });

//   io.on('connection', (socket) => {
//     console.log('socket connected', socket.id);
//     socket.on('disconnect', () => console.log('socket disconnected', socket.id));
//   });

//   ioInstance = io;
//   return io;
// }

// // helper to emit from controllers
// function getIo() {
//   if (!ioInstance) throw new Error('Socket.io not initialized');
//   return ioInstance;
// }

// module.exports = { initSocket, getIo };
