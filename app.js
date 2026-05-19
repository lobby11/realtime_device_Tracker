const express = require('express');
const app = express();
// socket.io setup
const http = require('http');
const path = require('path');
const socketIo = require('socket.io');
const server = http.createServer(app);
const io = socketIo(server);

// ejs setup
app.set('view engine', 'ejs');

app.set(express.static(path.join(__dirname, 'public')));

io.on('connection',function(socket){
    socket.on('send-location',function(data){
        io.emit('location-update',{id:socket.id},...data);
        // connected user location update to all users

    })
   socket.on('disconnect',function(){
    io.emit('user-disconnected',socket.id);
   })
    
    console.log('A user connected');
});
app.get("/",(req,res)=>{
    res.render("index");
});
server.listen(3000,()=>{
    console.log("Server is running on port 3000");
})