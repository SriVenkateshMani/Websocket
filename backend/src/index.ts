import express from "express";
import { WebSocketServer, WebSocket } from "ws";

const app = express();

// create a http server
const httpServer = app.listen(8080, () => {
    console.log("Server running on port 8080");
});

//create a ws service instance
const wss = new WebSocketServer({ server: httpServer });

// if we connect and the it is live for all the clients except the one who is sending send the data
wss.on("connection", function connection(socket) {

    socket.on("error", console.error);

    socket.on("message", function message(data, isBinary) {

        wss.clients.forEach(function each(client) {

            if (client !== socket && client.readyState === WebSocket.OPEN) {
                client.send(data, { binary: isBinary });
            }

        });

    });

    socket.send("Hello! Message From Server!!");

});