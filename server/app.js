import express from "express";
import {Server} from "socket.io";
import {createServer} from "http";
import cors from "cors";

const app=express();
const server=createServer(app);
const io=new Server(server,{
    cors:{
        origin:"http://localhost:5173",
        methods:["GET","POST"],
        credentials:true,
    }
});

app.get("/hi",(req,res)=>{
    res.send("Hello World!")
})

io.on("connect",(socket)=>{
    console.log("a user connected");
    console.log("Id",socket.id);

    socket.on("join-room",(room)=>{
        socket.join(room);
    })
    socket.on("message",({room,message})=>{
        console.log(room,message);
        socket.to(room).emit("recieved-message",message);
    })
    socket.on("disconnect",()=>{
        console.log("user disconnected",socket.id);
    })
})
server.listen(4000,()=>{
    console.log("Server is running on port 3000");
})