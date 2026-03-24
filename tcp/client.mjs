import net from "node:net";

const PORT = 3000;
const HOST = "localhost";

const client = net.createConnection({ port: PORT, host: HOST }, () => {
  console.log("🔗 Connected to server!");
  client.write("Hello from client! 👋\r\n");
});

client.on("data", (data) => {
  console.log("📬 Server replied:", data.toString().trim());
  client.end();
});

client.on("end", () => {
  console.log("🔌 Disconnected from server");
});

client.on("error", (err) => {
  console.error("Client error:", err.message);
});
