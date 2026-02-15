const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

app.use(cors());
app.use(express.json());

let passengers = 0;
const capacity = 40;

io.on("connection", (socket) => {

  console.log("Client connected");

  socket.on("sendLocation", (data) => {
    io.emit("receiveLocation", data);
  });

  socket.on("boardShuttle", () => {
    if (passengers < capacity) passengers++;
    io.emit("capacityUpdate", { current: passengers, max: capacity });
  });

  socket.on("leaveShuttle", () => {
    if (passengers > 0) passengers--;
    io.emit("capacityUpdate", { current: passengers, max: capacity });
  });

});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});
