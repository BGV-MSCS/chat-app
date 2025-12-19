import { useEffect, useRef, useState } from "react";
const useSingleSocketConnection = (url,reconnectInterval=3000)=>{
    const socket = useRef(null);
    const [isConnected, setIsConnected] = useState(null);
    const [error, setError] = useState(null);
    const [messages, setMessages] = useState([]);
    const reconnectTimer = useRef(null);
    const [latestTime, setLatestTime] = useState(null);

    const connect =()=>{
        if(socket.current) return;
        socket.current = new WebSocket(url);
        socket.current.onopen=()=>{
            console.log(`connected to websocket ${url}`);
            setIsConnected(true);
            setError(null);
        }
        //onMesaage from server
        socket.current.onmessage = (event)=>{
            try{
               let data = JSON.parse(event.data);
               setMessages(prev=>{
                let updatedMessages = [...prev, data];
                return updatedMessages.sort((a,b)=>a.timestamp-b.timestamp);
               })
            }catch(error){
              setError(error.message);
            }
        }
        //onError
        socket.current.onerror = (error)=>{
            setError(error.message);
        }
        //onConnectionClose
        socket.current.onclose = (event)=>{
            console.warn("connection Closed:",event);
            setIsConnected(false);
            socket.current = null;
            if(!event.wasClean){
              console.log("Attempting to reconnect...");
              reconnectTimer.current = setTimeout(connect,reconnectInterval);
            }
        }
        
    }
    const sendMessage = (messageText,toWhom,senderID)=>{
        if(socket.current && socket.current.readyState === WebSocket.OPEN){
            const messageObject = {
                sender: "client",
                senderID: senderID,
                text: messageText,
                to: toWhom,
                timestamp: Date.now(),
            }
            setMessages((prev)=>[...prev, messageObject]);
            socket.current.send(JSON.stringify(messageObject));
            setLatestTime(new Date().toLocaleTimeString());
        }else{
            console.warn("Socket is not open");
            setError("Socket is not open");
        }
    }
    useEffect(()=>{
        connect();
        return ()=>{
            if(socket.current){
                socket.current.close();
            }
            clearTimeout(reconnectTimer.current);
        }
    },[]);
    return { messages, isConnected, error , sendMessage, latestTime};
}
export default useSingleSocketConnection;