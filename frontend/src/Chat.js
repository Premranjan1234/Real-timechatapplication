import React, { useEffect, useState, useRef } from 'react';
import io from 'socket.io-client';
import axios from 'axios';

const socket = io('http://localhost:5000');

function Chat() {
  const [messages, setMessages] = useState([]);
  const [content, setContent] = useState('');
  const [sender] = useState('User' + Math.floor(Math.random() * 1000));
  const messagesEndRef = useRef(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/messages')
      .then((res) => setMessages(res.data));

    socket.on('receive_message', (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => socket.off('receive_message');
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!content.trim()) return;
    const msg = { sender, content };
    await axios.post('http://localhost:5000/api/messages', msg);
    socket.emit('send_message', msg);
    setContent('');
  };

  return (
    <div style={styles.container}>
      <div style={styles.chatBox}>
        <div style={styles.header}>💬 Real-Time Chat</div>

        <div style={styles.messages}>
          {messages.map((msg, i) => (
            <div
              key={i}
              style={{
                ...styles.message,
                alignSelf: msg.sender === sender ? 'flex-end' : 'flex-start',
                backgroundColor: msg.sender === sender ? '#DCF8C6' : '#F1F0F0',
              }}
            >
              <div style={styles.sender}>{msg.sender}</div>
              <div>{msg.content}</div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div style={styles.inputContainer}>
          <input
            style={styles.input}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Type a message..."
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          />
          <button style={styles.button} onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
}

export default Chat;

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#e9ebee',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatBox: {
    width: 400,
    height: 550,
    backgroundColor: '#fff',
    borderRadius: 10,
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    padding: 16,
    fontSize: 20,
    fontWeight: 'bold',
    borderBottom: '1px solid #ddd',
    textAlign: 'center',
    backgroundColor: '#4a90e2',
    color: '#fff',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  messages: {
    flex: 1,
    padding: 16,
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    overflowY: 'auto',
  },
  message: {
    padding: 10,
    borderRadius: 10,
    maxWidth: '70%',
    wordWrap: 'break-word',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  sender: {
    fontSize: 12,
    color: '#555',
    marginBottom: 4,
  },
  inputContainer: {
    display: 'flex',
    borderTop: '1px solid #ddd',
    padding: 12,
  },
  input: {
    flex: 1,
    padding: 10,
    borderRadius: 6,
    border: '1px solid #ccc',
    outline: 'none',
    fontSize: 14,
  },
  button: {
    marginLeft: 8,
    padding: '10px 16px',
    backgroundColor: '#4a90e2',
    color: '#fff',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontWeight: 'bold',
  },
};
