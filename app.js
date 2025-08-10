const express = require('express');
const app = express();
const http = require('http');
const path = require('path');
const socketio = require('socket.io');

const server = http.createServer(app);
const io = socketio(server);

// Set view engine
app.set('view engine', 'ejs');

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, 'public')));

// Handle socket connections
io.on('connection', function (socket) {
    console.log('A user connected');

    socket.on('send-location', function(data) {
        io.emit("received-location", { id: socket.id, ...data });
    });

    socket.on('disconnect', function() {
        console.log('A user disconnected');
    });
});

// Home route
app.get('/', function (req, res) {
    res.render('index');
});



server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
