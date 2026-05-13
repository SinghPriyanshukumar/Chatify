import { useState, useEffect } from "react";
import axios from "axios";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

export default function GroupChat({ group }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    socket.emit("joinGroup", group._id);

    axios.get(`/api/groups/messages/${group._id}`).then((res) => {
      setMessages(res.data);
    });

    socket.on("receiveGroupMessage", (msg) => {
      if (msg.groupId === group._id) {
        setMessages((prev) => [...prev, msg]);
      }
    });

    return () => {
      socket.emit("leaveGroup", group._id);
    };
  }, [group]);

  const sendMessage = async () => {
    const msg = {
      groupId: group._id,
      text
    };

    await axios.post("/api/groups/message", msg);
    socket.emit("sendGroupMessage", msg);

    setText("");
  };

  return (
    <div>
      <h2>{group.groupName}</h2>

      {messages.map((msg, i) => (
        <div key={i}>{msg.text}</div>
      ))}

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={sendMessage}>Send</button>
    </div>
  );
}