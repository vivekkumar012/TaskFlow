import List from "../models/List.js";
import Task from "../models/Task.js";
import Activity from "../models/Activity.js";
import { getIO } from "../socket/socketHandler.js";

export const getLists = async (req, res, next) => {
    try {
        const boardId = req.params.boardId || req.params.id;
        const lists = await List.find({ board: boardId }).sort('position');
        res.json(lists);
    } catch (error) {
        next(error);
    }
}

export const createList = async (req, res, next) => {
    try {
        const boardId = req.params.boardId || req.params.id;
        const count = await List.countDocuments({ board: boardId });
        const list = await List.create({
            title: req.body.title,
            board: boardId,
            position: count,
        });
        await Activity.create({
            board: boardId,
            user: req.user._id,
            action: 'created list',
            entity: 'list',
            entityId: list._id,
            metadata: { title: list.title },
        });
        res.status(201).json(list);
    } catch (error) {
        next(error);
    }
}

export const updateList = async (req, res, next) => {
    try {
        const list = await List.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!list) return res.status(404).json({ message: 'List not found' });
        res.json(list);
    } catch (error) {
        next(error);
    }
}

export const deleteList = async (req, res, next) => {
    try {
        const list = await List.findByIdAndDelete(req.params.id);
        if (!list) return res.status(404).json({ message: 'List not found' });
        await Task.deleteMany({ list: list._id });
        res.json({ message: 'List deleted' });
    } catch (error) {
        next(error);
    }
}

export const reorderLists = async (req, res, next) => {
    try {
        const { lists } = req.body; // [{ _id, position }]
        await Promise.all(lists.map(({ _id, position }) =>
            List.findByIdAndUpdate(_id, { position })
        ));
        res.json({ message: 'Reordered' });
    } catch (error) {
        next(error);
    }
}