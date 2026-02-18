import Board from "../models/Board.js";
import List from "../models/List.js";
import Task from "../models/Task.js";
import Activity from "../models/Activity.js";
import User from "../models/User.js";

export const getBoards = async (req, res, next) => {
    try {
        const boards = await Board.find({
            $or: [{ owner: req.user._id }, { members: req.user._id }]
        }).populate('owner members', 'name email avatar');
        res.json(boards);
    } catch (error) {
        next(error);
    }
}

export const createBoard = async (req, res, next) => {
    try {
        const board = await Board.create({
            ...req.body,
            owner: req.user._id,
            members: [req.user._id],
        });
        await board.populate('owner members', 'name email avatar');
        res.status(201).json(board);
    } catch (error) {
        next(error);
    }
}

export const getBoard = async (req, res, next) => {
    try {
        const board = await Board.findById(req.params.id)
            .populate('owner members', 'name email avatar');
        if (!board) return res.status(404).json({ message: 'Board not found' });
        const isMember = board.members.some(m => m._id.equals(req.user._id));
        if (!isMember) return res.status(403).json({ message: 'Access denied' });

        const lists = await List.find({ board: board._id }).sort('position');
        const tasks = await Task.find({ board: board._id })
            .populate('assignees', 'name email avatar')
            .populate('createdBy', 'name email')
            .sort('position');

        const listsWithTasks = lists.map(list => ({
            ...list.toObject(),
            tasks: tasks.filter(t => t.list.equals(list._id)),
        }));

        res.json({ ...board.toObject(), lists: listsWithTasks });
    } catch (error) {
        next(error);
    }
}

export const updateBoard = async (req, res, next) => {
    try {
        const board = await Board.findOneAndUpdate(
            { _id: req.params.id, owner: req.user._id },
            req.body,
            { new: true }
        ).populate('owner members', 'name email avatar');
        if (!board) return res.status(404).json({ message: 'Board not found' });
        res.json(board);
    } catch (error) {
        next(error);
    }
}

export const deleteBoard = async (req, res, next) => {
    try {
        const board = await Board.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
        if (!board) return res.status(404).json({ message: 'Board not found' });
        await List.deleteMany({ board: board._id });
        await Task.deleteMany({ board: board._id });
        await Activity.deleteMany({ board: board._id });
        res.json({ message: 'Board deleted' });
    } catch (error) {
        next(error);
    }
}

export const addMember = async (req, res, next) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: 'User not found' });
        const board = await Board.findOneAndUpdate(
            { _id: req.params.id, owner: req.user._id },
            { $addToSet: { members: user._id } },
            { new: true }
        ).populate('owner members', 'name email avatar');
        res.json(board);
    } catch (error) {
        next(error);
    }
}

export const searchTasks = async (req, res, next) => {
    try {
        const { q = '', page = 1, limit = 10 } = req.query;
        const skip = (page - 1) * limit;
        const query = { board: req.params.id };
        if (q) query.$text = { $search: q };
        const [tasks, total] = await Promise.all([
            Task.find(query).populate('assignees', 'name email avatar').skip(skip).limit(+limit),
            Task.countDocuments(query),
        ]);
        res.json({ tasks, total, page: +page, pages: Math.ceil(total / limit) });
    } catch (error) {
        next(error);
    }
}