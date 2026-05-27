import express from 'express';
import connectDB from './config/db.js';
import cors from 'cors';
import http from 'http';
import dotenv from 'dotenv';
import { Server } from 'socket.io';
import messageModel from './models/messageModel.js';
import router from './routes/route.js'
import jwt from 'jsonwebtoken'
import userModel from './models/userModel.js';

// loads environment variables from a .env file into process.env in Node.js.
dotenv.config();
const app=express();

app.use(cors());

//“Whenever the client sends JSON data in the request body, automatically convert it into a JavaScript object.”
app.use(express.json());

const server= http.createServer(app);
//This code creates a Socket.IO server and enables CORS settings for frontend connections.
const io=new Server(server, {
    cors:{
        origin:'http://localhost:5173',
        methods:['GET','POST']
    }
}
)

// This code listens for new socket connections and handles real-time messages between clients using Socket.IO.

io.on("connection", (socket) => {

      try {

    // token from frontend
    const token = socket.handshake.auth.token;

    if (!token) {
      console.log("No token");
      return;
    }

    // verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // store user details in socket
    socket.user = decoded;

    // console.log("User Connected:", socket.user.id);

  } catch (error) {

    console.log("Invalid Token");
    return;

  }

  //Server listens for a custom event called: message This event is usually emitted from frontend.
  socket.on("send_message", async (data) => {

  const id=socket.user.id
  const userDetails=await userModel.findById(id)

  const allData={
    ...data,
    userName:userDetails.name
  }
  const savedMessage = await messageModel.create(allData);

  io.emit("receive_message", savedMessage);
 });

  socket.on("disconnect", () => {

    console.log("User Disconnected");
  });
});

app.use(router);
connectDB();

const PORT=process.env.PORT || 5000;
server.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})