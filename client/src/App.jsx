import React from "react";
import {io} from "socket.io-client";
import {useEffect,useMemo,useState} from "react";
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

const App=()=>{
  const socket=useMemo(()=>io("http://localhost:4000"),[]);
  let [message,setMessage]=useState("");
  let [room,setRoom]=useState("");
  let [socketId,setSocketId]=useState("");
  let [messages,setMessages]=useState([]);
  let [roomName,setRoomName]=useState("");
  let updateMessage=(e)=>{
    setMessage(e.target.value);
  }
  let updateRoom=(e)=>{
    setRoom(e.target.value);
  }
  let handleSubmit=(e)=>{
    e.preventDefault();
    socket.emit("message",{message,room});
    setMessage("");
  }
  let joinRoomhandler=(e)=>{
    e.preventDefault();
    socket.emit("join-room",roomName);
    setRoomName("");
  }

  useEffect(()=>{
    
    socket.on("connect", () => {
        console.log("Connected to server", socket.id); 
        setSocketId(socket.id);
      });
    
    // socket.on("welcome",(data)=>{ 
    //     console.log(data);
    // })
    socket.on("recieved-message",(data)=>{
        console.log(data);
        setMessages((prev)=>[...prev,data]);
    })
    return()=>{
        console.log("Disconnected from server",socket.id);
        socket.disconnect();
    }
   
  },[socket]);
  return(
        <div>
            <form onSubmit={joinRoomhandler}>
                <TextField id="outlined-basic" label="room name" variant="outlined" value={roomName} onChange={(e)=>setRoomName(e.target.value)}/>
                <Button variant="text" type="submit">join room</Button>
            </form>
            <form onSubmit={handleSubmit}>
            <Typography variant="h6" gutterBottom>
               {socketId}
      </Typography>
           <TextField id="outlined-basic" label="message" variant="outlined" value={message} onChange={updateMessage}/>
           <TextField id="outlined-basic" label="room" variant="outlined" value={room} onChange={updateRoom}/>
           <Button variant="text" type="submit">Text</Button>
           </form>
           <Stack>
            {messages.map((message,index)=>(
            <Typography key={index}variant="h6" gutterBottom>
                {message}
            </Typography>
            ))}
           </Stack>
        </div>
    )
}
export default App;