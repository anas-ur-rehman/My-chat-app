const express = require('express');
const http = require('http');
const { Server } = require("socket.io");
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// 1. SERVE YOUR FRONTEND FILES
// This serves index.html, style.css, and script.js from the current folder
app.use(express.static(path.join(__dirname, '')));

// 2. THE WEBSOCKET CONNECTION
io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    // Listen for a message from ONE client
    socket.on('chat_message', (msg) => {
        console.log('Message received: ' + msg);
        
        // --- THE IMPORTANT CHANGE ---
        // 'broadcast' sends the message to everyone EXCEPT the sender.
        // This prevents you from getting double messages on your own screen.
        socket.broadcast.emit('chat_message', msg); 
    });

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

// 3. START THE SERVER
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});