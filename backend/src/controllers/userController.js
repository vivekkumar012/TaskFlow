import User from "../models/User.js";

export const searchUsers = async (req, res, next) => {
    try {
        const { q } = req.query;
        const users = await User.find({
            $or: [
                { email: { $regex: q, $options: 'i' } },
                { name: { $regex: q, $options: 'i' } },
            ]
        }).select('name email avatar').limit(10);
        res.json(users);
    } catch (error) {
        next(error);
    }
}