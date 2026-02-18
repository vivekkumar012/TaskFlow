import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Activity from '../models/Activity.js';

let io;

export const initSocket = (server) => {
    io = new Server(server, {
        cors: {
            origin: process.env.CLIENT_URL,
            credentials: true,
        },
    });

    // Auth middleware for socket
    io.use(async (socket, next) => {
        try {
            const token = socket.handshake.auth.token;
            if (!token) return next(new Error('Authentication error'));

            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            socket.user = await User.findById(decoded.id).select('-password');

            next();
        } catch (err) {
            next(new Error('Authentication error'));
        }
    });

    io.on('connection', (socket) => {
        console.log(`User connected: ${socket.user.name}`);

        socket.on('join-board', (boardId) => {
            socket.join(`board:${boardId}`);
            socket.to(`board:${boardId}`).emit('user:joined', {
                user: { _id: socket.user._id, name: socket.user.name },
            });
        });

        socket.on('leave-board', (boardId) => {
            socket.leave(`board:${boardId}`);
        });

        socket.on('disconnect', () => {
            console.log(`User disconnected: ${socket.user.name}`);
        });
    });

    return io;
};

export const getIO = () => {
    if (!io) throw new Error('Socket not initialized');
    return io;
};
