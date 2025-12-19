const WebSocket = require('ws');
const http = require('http');

const server = http.createServer();
const wss =  new WebSocket.Server({server});

const clients = new Map();

wss.on('connection',(ws,request)=>{
 const userId = new URL(request.url, `http://${request.headers.host}`).searchParams.get('userId');
 console.log("userId:",userId);
 if(!userId){
    ws.close(4000, "UserId is required");
    return;
 }
 clients.set(userId, ws);
 console.log(`User ${userId} Connected`);
 ws.on('message',(message)=>{
    try{ 
     const clientMessage = JSON.parse(message.toString());
     const recipientsWs = clients.get(clientMessage.to);
     if(recipientsWs && recipientsWs.readyState === WebSocket.OPEN){
         recipientsWs.send(JSON.stringify({
            sender: "server",
            senderId: userId,
            text:clientMessage.text,
            timestamp: Date.now(),
         }));
         console.log(`message from ${userId} sent to ${clientMessage.to}`)
     }else{
       console.log(`Recipent ${clientMessage.to} not found or not connnected`);
     }
    }catch(error){
     console.error("Error parsing or sending message", error);
    }
 });
//Handle connection close
ws.on('close',()=>{
  clients.delete(userId);
  console.log(`User ${userId} disconnected`);
});
});

server.listen(2345,()=>{
    console.log("Server Listening on port: 2345");
});