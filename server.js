const http = require("http");
const WebSocket = require("ws");

const PORT = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
    res.writeHead(200);
    res.end("WebSocket server is running");
});

const wss = new WebSocket.Server({ server });

wss.on("connection", (socket) => {
    socket.on("message", (message) => {
        wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(message.toString());
            }
        });
    });
});

server.listen(PORT, () => {
    console.log("Server berjalan di port", PORT);
});
