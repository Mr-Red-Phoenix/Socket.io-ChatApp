//Node server which will handle socket io connections
const io=require("socket.io")(8000, {
    cors: { origin: "*" }
});
const users={};

io.on('connection', socket => {
    socket.on('user-joined', username => {
        console.log("New user", username)
        users[socket.id] = username;
        socket.emit('user-joined', username);//all users
        socket.broadcast.emit('user-joined', username);//all users except the one who joined
    });
    socket.on('send', message => {
        socket.broadcast.emit('receive', {message: message, name: users[socket.id]});
    });
    socket.on('disconnect', () => {
        socket.broadcast.emit('user-left', users[socket.id]);
        delete users[socket.id];
    });
})