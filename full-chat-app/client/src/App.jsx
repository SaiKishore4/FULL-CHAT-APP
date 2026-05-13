import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');

function App() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState('');

  useEffect(() => {
    socket.emit('joinRoom', 'general');

    socket.on('receiveMessage', (data) => {
      setMessages((prev) => [...prev, data]);
    });

    socket.on('typing', (data) => {
      setTyping(`${data.user} is typing...`);

      setTimeout(() => {
        setTyping('');
      }, 1000);
    });

    return () => {
      socket.off('receiveMessage');
      socket.off('typing');
    };
  }, []);

  const sendMessage = () => {
    if (message.trim() === '') return;

    const data = {
      room: 'general',
      user: 'Sai',
      text: message,
    };

    socket.emit('sendMessage', data);

    setMessages((prev) => [...prev, data]);

    setMessage('');
  };

  return (
    <div
      style={{
        padding: '20px',
        fontFamily: 'Arial',
      }}
    >
      <h1>Real-Time Chat App</h1>

      <div
        style={{
          border: '1px solid gray',
          height: '300px',
          overflowY: 'scroll',
          padding: '10px',
          marginBottom: '10px',
        }}
      >
        {messages.map((msg, index) => (
          <div key={index}>
            <strong>{msg.user}: </strong>
            {msg.text}
          </div>
        ))}
      </div>

      <p>{typing}</p>

      <input
        type="text"
        value={message}
        placeholder="Type message..."
        onChange={(e) => {
          setMessage(e.target.value);

          socket.emit('typing', {
            room: 'general',
            user: 'Sai',
          });
        }}
        style={{
          padding: '10px',
          width: '70%',
        }}
      />

      <button
        onClick={sendMessage}
        style={{
          padding: '10px',
          marginLeft: '10px',
        }}
      >
        Send
      </button>
    </div>
  );
}

export default App;