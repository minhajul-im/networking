# TCP (Transmission Control Protocol)

TCP is a reliable transport layer protocol. It is **bidirectional**, meaning both client and server can send and receive data.

## 🔗 Connection (3-Way Handshake)

TCP establishes a connection using a **3-way handshake**:

1. Client sends **SYN**
2. Server replies with **SYN-ACK**
3. Client sends **ACK**

After this, the connection is established.

### 📌 Real-life Example

Imagine inviting a friend:

- You: "Hey, you're invited this Eid!" (SYN)
- Friend: "Okay, I accept!" (SYN-ACK)
- You: "Great, confirmed!" (ACK)

Now both sides agree — connection established.

---

## 🧠 How TCP Works Internally

TCP is implemented inside the **operating system kernel (e.g., Linux kernel)** — not in Node.js, Go, or Python directly.

When a connection request comes:

- OS creates a **SYN queue** (half-open connections)
- After handshake completes, it moves to **accept queue**

Your application (Node.js, Go, Python) listens on a port and gets notified when a connection is ready.

---

## ⚙️ Important Concept

TCP is not directly "talking" to Node.js or your application.

Instead:

- TCP is handled by the OS kernel
- Your app interacts through system calls (like `accept`, `read`, `write`)

So you can think:

👉 TCP = low-level system layer
👉 Node.js = high-level wrapper using it

---

## 💻 Example (Node.js TCP Server)

```js
import net from "node:net";

const PORT = 3000;

const server = net.createServer((socket) => {
  console.log("Client connected");

  socket.on("data", (data) => {
    const message = data.toString().trim();
    console.log("Received:", message);

    socket.write(`Echo: ${message}\n`);
  });

  socket.on("end", () => {
    console.log("Client disconnected");
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

---

## 💻 Example (Client)

```js
import net from "node:net";

const client = net.createConnection({ port: 3000 }, () => {
  console.log("Connected to server");
  client.write("Hello server!");
});

client.on("data", (data) => {
  console.log("Reply:", data.toString());
  client.end();
});
```

---

## 🎯 Final Thought

TCP ensures:

- Reliable delivery
- Ordered data
- Error checking

If you want to understand real TCP, explore the **Linux kernel networking stack**.
