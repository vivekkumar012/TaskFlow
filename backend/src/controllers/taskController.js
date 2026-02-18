import Task from "../models/Task.js";
import Activity from "../models/Activity.js";
import { getIO } from "../socket/socketHandler.js";

export const getTasksByList = async (req, res, next) => {
    try {
        const tasks = await Task.find({ list: req.params.listId })
            .populate('assignees', 'name email avatar')
            .populate('createdBy', 'name email')
            .sort('position');
        res.json(tasks);
    } catch (error) {
        next(error);
    }
}

export const createTask = async (req, res, next) => {
    try {
        const count = await Task.countDocuments({ list: req.params.listId });
        const task = await Task.create({
            ...req.body,
            list: req.params.listId,
            createdBy: req.user._id,
            position: count,
        });
        await task.populate('assignees createdBy', 'name email avatar');
        await Activity.create({
            board: task.board,
            user: req.user._id,
            action: 'created task',
            entity: 'task',
            entityId: task._id,
            metadata: { title: task.title },
        });
        getIO().to(`board:${task.board}`).emit('task:created', task);
        res.status(201).json(task);
    } catch (error) {
        next(error);
    }
}

export const getTask = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id)
            .populate('assignees', 'name email avatar')
            .populate('createdBy', 'name email');
        if (!task) return res.status(404).json({ message: 'Task not found' });
        res.json(task);
    } catch (error) {
        next(error);
    }
}

export const updateTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true })
            .populate('assignees', 'name email avatar')
            .populate('createdBy', 'name email');
        if (!task) return res.status(404).json({ message: 'Task not found' });
        await Activity.create({
            board: task.board,
            user: req.user._id,
            action: 'updated task',
            entity: 'task',
            entityId: task._id,
            metadata: { title: task.title },
        });
        getIO().to(`board:${task.board}`).emit('task:updated', task);
        res.json(task);
    } catch (error) {
        next(error);
    }
}

export const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        if (!task) return res.status(404).json({ message: 'Task not found' });
        await Activity.create({
            board: task.board,
            user: req.user._id,
            action: 'deleted task',
            entity: 'task',
            entityId: task._id,
            metadata: { title: task.title },
        });
        getIO().to(`board:${task.board}`).emit('task:deleted', { _id: task._id, list: task.list });
        res.json({ message: 'Task deleted' });
    } catch (error) {
        next(error);
    }
}

export const moveTask = async (req, res, next) => {
    try {
        const { listId, position } = req.body;
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { list: listId, position },
            { new: true }
        ).populate('assignees', 'name email avatar');
        await Activity.create({
            board: task.board,
            user: req.user._id,
            action: 'moved task',
            entity: 'task',
            entityId: task._id,
            metadata: { title: task.title },
        });
        res.json(task);
    } catch (error) {
        next(error);
    }
}

