import dgram from "node:dgram";

const client = dgram.createSocket("udp4");
const PORT = 4000;

for (let i = 0; i < 5; i++) {
  const msg = `msg ${i}`;
  setTimeout(() => {
    client.send(msg, PORT, "localhost");
  }, 200 * i);
}

client.on("message", (msg) => {
  console.log("📬 Server replied:", msg.toString());
});

setTimeout(() => {
  client.close();
}, 1000);
