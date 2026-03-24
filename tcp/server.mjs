import net from "node:net";

const PORT = 3000;

const server = net.createServer((socket) => {
  console.log("✅ Client connected!");

  socket.on("data", (data) => {
    const message = data.toString().trim();
    console.log(`📨 Received: ${message}`);

    socket.write(`Echo from server: ${message}\r\n`);
  });

  socket.on("end", () => {
    console.log("❌ Client disconnected");
  });

  socket.on("error", (err) => {
    console.error("Socket error:", err.message);
  });
});

server.listen(PORT, () => {
  console.log(`🚀 TCP Server listening on port ${PORT}`);
});

server.on("error", (err) => {
  console.error("Server error:", err.message);
});
