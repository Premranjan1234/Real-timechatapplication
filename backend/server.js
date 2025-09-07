const http = require('http');
const app = require('./app');
const mongoose = require('mongoose');
const { Server } = require('socket.io');
const dotenv = require('dotenv');
const connectDB = require('./db');



const server = http.createServer(app);
dotenv.config({path:'./env'})

const io = new Server(server, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

// DB Connection
connectDB().then(
    app.listen(process.env.PORT||8000,()=>{
        console.log(`app is listening on port: ${process.env.port}`)
    })
).catch((error)=>{
    console.log("connection failed:",error)
});

// Socket.IO
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('send_message', (data) => {
    io.emit('receive_message', data);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
