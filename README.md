# Networking

This project explores various networking protocols and technologies. Below are simple explanations of key concepts:

## TCP (Transmission Control Protocol)

A reliable, connection-oriented protocol that ensures data is delivered in order and without errors. Used for applications requiring guaranteed delivery, like web browsing and email. Example: [TCP Implementation](https://github.com/minhajul-im/networking/tree/main/tcp)

## UDP (User Datagram Protocol)

A fast, connectionless protocol that sends data without guarantees of delivery or order. Ideal for real-time applications like video streaming and gaming where speed matters more than reliability. Example: [UDP Implementation](https://github.com/minhajul-im/networking/tree/main/udp)

## QUIC (Quick UDP Internet Connections)

A transport protocol built on UDP that provides reliable, secure connections with lower latency. Designed to improve web performance by reducing connection setup time.

## HTTP (HyperText Transfer Protocol)

The protocol used for transferring data over the web. It defines how messages are formatted and transmitted between clients and servers, forming the foundation of the World Wide Web.

## HTTP/3

The latest version of HTTP that runs over QUIC instead of TCP. It aims to make web communications faster and more secure by leveraging QUIC's advantages.

## TLS (Transport Layer Security)

A cryptographic protocol that provides secure communication over a network. It encrypts data to prevent eavesdropping and tampering, commonly used to secure HTTPS connections.

## Socket

An endpoint for sending or receiving data across a network. It acts as a communication interface between applications and the network layer, allowing programs to connect and exchange data.

## WebRTC (Web Real-Time Communication)

A technology that enables real-time communication directly between browsers without plugins. Used for video calls, voice chats, and peer-to-peer data sharing in web applications.
