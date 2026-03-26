## 📌 What is gRPC?

gRPC is a high-performance communication framework that allows different applications (services) to talk to each other.

It is mainly used in **backend systems** and **microservices**.

---

## 🧠 Core Idea

- **Server** → Provides functions (services)
- **Client** → Calls those functions

👉 Example:
Client sends:

```
Add(5, 3)
```

Server returns:

```
8
```

---

## 📦 How gRPC Works

1. Define API using `.proto` file
2. Client sends request
3. Request is converted to **binary (Protocol Buffers)**
4. Server receives and processes it
5. Server sends back response (binary)
6. Client decodes and uses it

---

## 📄 Example `.proto`

```proto
syntax = "proto3";

service MathService {
  rpc Add (AddRequest) returns (AddResponse);
}

message AddRequest {
  int32 a = 1;
  int32 b = 2;
}

message AddResponse {
  int32 result = 1;
}
```

---

## ⚙️ Components

### 1. Server

- Handles requests
- Contains business logic

### 2. Client

- Calls server methods

### 3. Proto File

- Defines structure (contract)

---

## 🔄 Data Format

- Uses **Protocol Buffers (Protobuf)**
- Data is sent as **binary**
- Faster than JSON

---

## 🚀 Advantages

- ⚡ Fast (binary + HTTP/2)
- 📦 Small payload size
- 🧩 Strong typing
- 🔁 Supports streaming
- 🤖 Auto code generation

## 🎯 When to Use gRPC?

- Microservices communication
- High-performance systems
- Real-time apps (chat, streaming)
- Internal APIs
