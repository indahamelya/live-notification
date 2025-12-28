const http = require("http");
const WebSocket = require("ws");

const PORT = process.env.PORT || 8080;

// 1. HTTP server (WAJIB untuk Railway)
const server = http.createServer((req, res) => {
    res.writeHead(200);
    res.end("WebSocket server is running");
});

// 2. WebSocket server NEMPEL ke HTTP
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

// 3. Listen ke PORT Railway
server.listen(PORT, () => {
    console.log("Server berjalan di port", PORT);
});
