// websockets/socketHandler.js
export default function socketHandler(socket, io) {
  // Handle custom events
  socket.on('message', (data) => {
    console.log('Message from client:', data);
    io.emit('message', {
      userId: socket.id,
      ...data
    });
  });

  // Handle room joining
  socket.on('joinRoom', (room) => {
    socket.join(room);
    console.log(`User ${socket.id} joined room: ${room}`);
  });

  // Handle room leaving
  socket.on('leaveRoom', (room) => {
    socket.leave(room);
    console.log(`User ${socket.id} left room: ${room}`);
  });

  // Handle notifications
  socket.on('notify', (data) => {
    io.to(data.room).emit('notification', {
      userId: socket.id,
      ...data
    });
  });
}
