
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

const users = {};  // { socketId: pseudo }
const polls = [];  // [{ id, question, options, votes:[] }]

io.on('connection', (socket) => {
    socket.on('user:join', ({ pseudo }) => {
        users[socket.id] = pseudo;
    });

    socket.on('poll:create', ({ question, options }) => {
        const poll = {
            id: Date.now(),
            question,
            options,
            votes: new Array(options.length).fill(0),
            voters: {}
        };
        polls.push(poll);
        io.emit('polls:update', polls);
    });

    socket.on('poll:vote', ({ pollId, optionIndex }) => {
        const poll = polls.find(p => p.id === pollId);
        if (poll && !poll.voters[socket.id]) {
            poll.votes[optionIndex]++;
            poll.voters[socket.id] = optionIndex;
            io.emit('polls:update', polls);
        }
    });

    socket.on('disconnect', () => {
        delete users[socket.id];
    });
});

server.listen(5002, () => console.log('Server listening on port 5002'));