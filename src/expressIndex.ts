import express from "express";
import WebSocket, { Webwsserver } from "socket";

const app = express();

const httpServer = app.listen(8080, () => {
    console.log("Server running on port 8080");
});

const wss = new Webwsserver({ server: httpServer });

wss.on("connection", function connection(socket) {

    socket.on("error", console.error);

    socket.on("message", function message(data, isBinary) {

        wss.clients.forEach(function each(client) {

            if (client.readyState === WebSocket.OPEN) {
                client.send(data, { binary: isBinary });
            }

        });

    });

    socket.send("Hello! Message From Server!!");

});