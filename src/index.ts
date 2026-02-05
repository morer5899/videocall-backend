import express from "express"
import http, { METHODS } from "http"
import {Server} from "socket.io";
import config from "./config/serverConfig.js"
import cors from "cors";
const app=express();
app.use(cors({
  origin:"*"
}))
const server=http.createServer(app);
const io=new Server(server,{
  cors:{
    origin:"*",
    METHODS:["GET","POST"]
  }
})

io.on("connection",(socket)=>{
  console.log(`new user connected ${socket.id}`)
  socket.on("disconnect",()=>{
    console.log(`user disconnected ${socket.id}`)
  })
})

server.listen(config.PORT,()=>{
  console.log(`Server is running at PORT ${config.PORT}`)
})
