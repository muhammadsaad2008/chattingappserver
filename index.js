import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
    credentials: true,
  },
  maxHttpBufferSize: 1e7,
});

io.on("connection", (socket) => {
  console.log("a user connected", socket.id);

  socket.on("join", (roomId) => {
    socket.join(roomId);
  });

  socket.on("leave", (roomId) => {
    socket.leave(roomId);
  });

  socket.on("send", (pocket) => {
    io.to(pocket.roomId).emit("message", pocket);
  });
});

server.listen(5050, () => {
  console.log("server is running on port 5050");
});
