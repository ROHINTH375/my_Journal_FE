"use client";

import { io, type Socket } from "socket.io-client";
import { API_URL } from "./user-api";

let socket: Socket | null = null;

// Lazily creates a single shared connection, authenticated by the same
// httpOnly cookie (user_token or token) the REST API uses — the server's
// io.use() middleware in server.js reads it straight off the handshake.
export function getSocket(): Socket {
  if (!socket) {
    socket = io(API_URL, { withCredentials: true, autoConnect: false });
  }
  return socket;
}

export function disconnectSocket() {
  socket?.disconnect();
  socket = null;
}
