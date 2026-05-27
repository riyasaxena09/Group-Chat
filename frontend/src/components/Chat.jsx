import { useEffect, useState } from "react";
import axios from 'axios';
import { socket } from "../sockets/socket";
import { Link, useNavigate } from "react-router-dom";

function Chat() {

  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const navigate=useNavigate();
  const userName=localStorage.getItem("userName")
  const sendMessage=()=>{
    if(!message) return;

    const messageData = {
      text: message
    };

    // Emit the message to the server using Socket.IO
    socket.emit('send_message', messageData);
    setMessage('');
  }
  const token=localStorage.getItem("token");
  const fetchData=async()=>{
    const res= await axios('http://localhost:5000/messages', {
     method: 'GET',
     headers: {
       authorization: token
     }
    });
    setMessages(res.data);
  }


  const logout = () => {

    // Remove token
    localStorage.removeItem("token");

    // Disconnect socket
    socket.disconnect();

    // Redirect to login
    navigate("/login");
  };

    useEffect(() => {

  if(!socket.connected){
    socket.connect();
  }
    socket.on("receive_message", (data) => {
       console.log(data);
      setMessages((prev) => [...prev, data]);
    });
    
    fetchData();

    return () => {
      socket.off("receive_message");
    };

  }, []);

  return (
    <div className="chatBox">
      <button className="logout" onClick={logout}>logout</button>
         <h1>Chat APP USER-{userName}</h1>
         <button>
<Link to="/">Chat</Link></button>

        <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={sendMessage}>
        Send
      </button>

         <div className="msg">
        {
          messages.map((msg, index) => (
            <div className="chat">
            <p key={index}>
              {msg.text}
            </p>
            <div className="user">
            <span>{msg.userName}</span>
             <span>{msg.createdAt}</span>
            </div>
            </div>
          ))
        }

      </div>
   </div>

  )
}

export default Chat
