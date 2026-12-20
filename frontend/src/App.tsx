import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { useState, useEffect } from 'react';

function App() {
  const [socket, setSocket] = useState<null | WebSocket>(null);
  const [messages, setMessages] = useState<string[]>([])
  const [message, setMessage] = useState("")
  useEffect(() => {
    const socket = new WebSocket("ws://localhost:8080")
    
    socket.onopen = () => {
      console.log("Connected")
      setSocket(socket)
    }

    socket.onmessage = message => {
      console.log(`Received message: ${message.data}`)
      setMessages(m => [...m, message.data])
    }

    return () => {
      socket.close()
    }
  }, [])

  if(!socket){
    return(
      <div>
        Connecting to socket server...
      </div>
    )
  }

  function handleClick(){
    socket.send(message)
  }
   return(
    <div>
      <input onChange = {(e) => {
        setMessage(e.target.value)
      }}></input>
      <button onClick = {handleClick}>
        Send
      </button>
      {messages}
    </div>
   )
}

export default App
