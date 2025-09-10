const mongoose = require('mongoose');
const express = require('express');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');
const cors = require('cors');
const userRouter = require("./routes/userRoutes");
const { Server } = require('socket.io')
const http = require('http')
dotenv.config();

const app = express();
const server = http.createServer(app)
const io = new Server(server, { cors: { origin: '*' } })
io.on("connection", socket => {
  console.log(socket.id)
  socket.on("chatMessage", (msg) => {
    console.log("message received:", msg)
    
    io.emit("chatMessage", msg)
  })

  socket.on("disconnect", () => {
    console.log("user disconnected:", socket.id);
  })
})


app.use(cors());
app.use(bodyParser.json());


app.use("/api", userRouter);

mongoose.connect(process.env.MONGDB_URL, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log(" MongoDB connected..."))
  .catch(err => console.log(" MongoDB error:", err));

server.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
