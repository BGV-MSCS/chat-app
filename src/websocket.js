import { useEffect, useRef, useState } from "react";
const useWebSocket = (url, reconnectInterval=3000)=>{
    const socketRef = useRef(null);
    const reconnectTimer = useRef(null);
    const [messages, setMessages] = useState([]);
    const [isConnected, setIsConnected] = useState(false);
    const[error, setError] = useState(null);
    const[latestTime, setLatestTime] = useState(null);


    const connect = ()=>{
        if(socketRef.current) return;
        socketRef.current = new WebSocket(url);

        socketRef.current.onopen = ()=>{
            console.log("connected to websocket");
            setIsConnected(true);
            setError(null);
        }
        socketRef.current.onmessage = (event)=>{
            try{
              const data =JSON.parse(event.data);
              setMessages((prev)=>{
                const updatedMessages = [...prev, data];
                return updatedMessages.sort((a,b)=>a.timestamp-b.timestamp);
              });
              setLatestTime(new Date(data.timestamp).toLocaleTimeString());

            }catch(error){
                console.error("Error parsing the data",error);
            }
        }
        socketRef.current.onerror = (error)=>{
            console.log("Websocket error:",error);
        }
        socketRef.current.onclose = (event)=>{
            console.warn("websocket is closed", event);
            setIsConnected(false);
            socketRef.current = null;
            if(!event.wasClean){
                console.log("Attempting to reconnect ...");
                reconnectTimer.current = setTimeout(connect, reconnectInterval);
            }
        }
    }
    const sendMessage = (messageText)=>{
        if(socketRef.current && socketRef.current.readyState === WebSocket.OPEN){
            const messageObject = {
                sender: "client",
                text: messageText,
                timestamp: Date.now(),
            }
            setMessages((prev) => [...prev, messageObject]);
            socketRef.current.send(JSON.stringify(messageObject));
            setLatestTime(new Date().toLocaleTimeString());
        }else{
            console.warn("Websocket is not open, Message is not sent");
        }
    }
    useEffect(()=>{
       connect();
       return ()=>{
        if(socketRef.current){
            socketRef.current.close();
        }
        clearTimeout(reconnectTimer.current);
       }
    },[]);
    return { messages, sendMessage, isConnected, error, latestTime};
}

export default useWebSocket;