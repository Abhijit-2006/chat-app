
require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

let users = {};

io.on("connection", (socket) => {

    console.log("User connected");

    socket.on("join", (username) => {

        users[socket.id] = username;

        // send online message to others
        socket.broadcast.emit("user_online", username);

    });

    socket.on("send_message", (data) => {

        io.emit("receive_message", {
            id: Date.now(),
            message: data.message,
            sender: data.sender
        });

    });

    socket.on("delete_everyone", (id) => {

        io.emit("delete_message", id);

    });

    socket.on("disconnect", () => {

        let username = users[socket.id];

        if (username) {
            socket.broadcast.emit("user_offline", username);
        }

        delete users[socket.id];

    });

});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
console.log("Server running on port " + PORT);
});