require("dotenv").config();
const http = require("http");
const { Server } = require("socket.io");
const pollRoutes = require("./routes/Poll.route.js");
const express = require("express");
const path = require('path');
const cors = require("cors");
const connectDB = require("./db.js");
const Poll = require("./models/Poll.model.js");
//DB Connection
connectDB();

const app = express();
const httpServer = http.createServer(app);
const isProduction = process.env.NODE_ENV === 'production';

//Sockets CORS
// const io = new Server(httpServer, {
//   cors: {
//     origin: isProduction ? false : "http://localhost:3000",
//     methods: ["GET", "POST"],
//   },
// });

const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

//MIDDLEWARE
app.use(express.json());
// app.use(cors({ origin: isProduction ? false : "http://localhost:3000", methods: ["GET", "POST"] }));
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));

//REST API ROUTES
app.use("/api/polls", pollRoutes);

//Server React production build
if (isProduction) {
    const buildPath = path.join(__dirname, '../client/build');
    app.use(express.static(buildPath));

//Catch-all: serve index.html for any non-API route (SPA support)
app.use((req, res) => {
    res.sendFile(path.join(buildPath, 'index.html'));
}); 
} else {

// Dev health check
app.get("/", (req, res) => {
  res.json({ status: "Livepole is running properly on server" });
});
}

//SOCKET.io EVENTS
io.on("connection", (socket) => {
  console.log(`Client Connected: ${socket.id}`);
  //Join a Poll Room
  socket.on("joinPoll", (pollId) => {
    socket.join(pollId);
    console.log(`Socket ${socket.id} joined Room: ${pollId}`);
  });
  //Handle Poll Submission by Socket
  socket.on("submitVote", async ({ pollId, optionIndex }) => {
    console.log("Vote Received");
    console.log("pollId:", pollId);
    console.log("optionIndex:", optionIndex);
    try {
      const poll = await Poll.findById(pollId);
      if (!poll) return;

      if (optionIndex < 0 || optionIndex >= poll.options.length) return;
      console.log("Before:", poll.options);
      poll.options[optionIndex].votes += 1;
      poll.totalVotes += 1;
      console.log("After:", poll.options);
      await poll.save();
      console.log("Saved Successfully");

      //BroadCast udated poll to all clients in the room
      io.to(pollId).emit("pollUpdated", poll);
    } catch (err) {
      console.log("Vote Error by Socket:", err);
      console.error(err);
      console.error(err.stack);
    }
  });

//Delete Poll

socket.on("deletePoll", async (pollId) => {
    await Poll.findByIdAndDelete(pollId);
    io.emit("pollDeleted", pollId);
});


  // Exit Poll Room
  socket.on("disconnect", () => {
    console.log(`Client Disconnected: ${socket.id}`);
  });
});



const PORT = process.env.PORT || 4000;
httpServer.listen(PORT, () => {
  console.log(`Live server is running well !!!`);
});
