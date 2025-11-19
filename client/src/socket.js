import { io } from "socket.io-client";

// Replace this with your Render backend URL:
export const socket = io("https://collaborative-react-app-test.onrender.com", {
  transports: ["websocket"],
});

