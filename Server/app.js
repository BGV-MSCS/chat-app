import WebSocket from "ws";
const wss = new WebSocket.Server({ port: 2345 });
console.log("server listening on port ws://localhost:2345");
wss.on("connection", (ws) => {
  ws.send(
    JSON.stringify({
      message: "Welcome to Wrbsocket Server!",
      sender: "server",
      timestamp: Date.now(),
    })
  );
  ws.on("message", (message) => {
    try {
      const clientMessage = JSON.parse(message.toString());
      console.log("Received", clientMessage);
      const broadcastMessage = {
        sender: "server",
        text: clientMessage.text,
        timestamp: Date.now(),
      };

      wss.clients.forEach((client) => {
        console.log("wss clients", wss.clients);
        if (client.readyState === WebSocket.OPEN) {
          console.log("broad casting message:", broadcastMessage);
          client.send(JSON.stringify(broadcastMessage));
        }
      });
    } catch (error) {
      console.log("Error parsing the client message :", error);
    }
  });
  ws.on("close", () => {
    console.log("connection closed");
  });
});
