# UDP (User Datagram Protocol)

-> UDP is a fast transport layer protocol; it is **connectionless**, meaning there is no connection between client and server.
-> it is also **bidirectional**, both client and server can send data, but there is no guarantee anything will arrive.

---

## ⚡ No Connection (No Handshake)

-> unlike TCP, UDP does not have handshake; no SYN, ACK nothing.

-> client just sends data and hopes the server receives it.

---

## 📌 Real-life Example

-> for example in real-life you shout to your friend:

1. hey bro come here!!!
2. maybe your friend hears you
3. maybe not
4. maybe he hears wrong

-> you don’t confirm anything

👉 this is UDP

---

## 🧠 How UDP Works Internally

-> UDP is also handled inside the **operating system kernel (like Linux kernel)**

-> when you send data:

- OS wraps your data into a packet
- sends it through network

-> there is:

- no connection queue
- no handshake
- no guarantee

---

## ⚠️ Important Things

-> UDP does NOT guarantee:

- delivery ❌
- order ❌
- duplication ❌

-> packets can be:

- lost
- duplicated
- out of order

---

## ⚙️ Application Behavior

-> node.js, go, python server don’t maintain connection

-> they just:

- listen on a port
- receive messages
- respond if needed

👉 each message is independent

---

## 💻 Example (Node.js UDP)

```js
import dgram from "node:dgram";

const server = dgram.createSocket("udp4");

server.on("message", (msg, rinfo) => {
  console.log("Received:", msg.toString());

  server.send("Hello from server", rinfo.port, rinfo.address);
});

server.bind(4000);
```

---

## 🎯 Final Thought

-> UDP is very fast but unreliable

-> use UDP when:

- speed is more important than accuracy

examples:

- live streaming
- online gaming
- voice/video call

---

## 🔥 Summary

👉 TCP = reliable, connection-based
👉 UDP = fast, connectionless

-> TCP is like calling someone
-> UDP is like shouting in the street

i hope u got it guys 😄
