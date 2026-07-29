import { io } from 'socket.io-client';

const socket = io  ('http://localhost:4000', {
    autoConnect: true,
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
});

// Debug listeners to verify connection status in the browser console
// socket.on('connect', () => {
//     console.log('Socket connected:', socket.id);
// });

// socket.on('connect_error', (err) => {
//     console.error('Socket connect_error:', err.message || err);
// });

// socket.on('disconnect', (reason) => {
//     console.log('Socket disconnected:', reason);
// });

export default socket;