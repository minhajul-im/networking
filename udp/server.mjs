import dgram from "node:dgram";

const server = dgram.createSocket("udp4");

server.on("message", (msg, rinfo) => {
  console.log(`📨 Received: ${msg}`);
  console.log(`From: ${rinfo.address}:${rinfo.port}`);

  // send response
  server.send("Hello from UDP server!", rinfo.port, rinfo.address);
});

server.on("listening", () => {
  const address = server.address();
  console.log(`🚀 UDP Server listening on ${address.address}:${address.port}`);
});

const PORT = 4000;
server.bind(PORT);
