import WebSocket, { WebSocketServer } from "ws";
import http from "http";


// create a http server natively
const server = http.createServer((request, response) => {
    response.end("hi there");
});

// create a web socket server instance
const wss = new WebSocketServer({ server });

let userCount = 0
wss.on("connection", function connection(socket){
    socket.on("error", (err) => console.log(err));

    // send the message to everyone who is connected
    socket.on("message", function message(data, isBinary){
        wss.clients.forEach(function each(client){
            if(client.readyState === WebSocket.OPEN){
                client.send(data, {
                    binary : isBinary
                })
            }
        })
    })

    console.log("User connected", ++userCount);

})
server.listen(8080, () => {
    console.log("Listening on port 8080")
});