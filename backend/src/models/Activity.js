import mongoose from "mongoose";

const activitySchema = new mongoose.Schema({
    board: { type: mongoose.Schema.Types.ObjectId, ref: 'Board', required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    action: { type: String, required: true },
    entity: { type: String },
    entityId: { type: mongoose.Schema.Types.ObjectId },
    metadata: { type: Object, default: {} },
}, { timestamps: true });

activitySchema.index({ board: 1, createdAt: -1 });

const Activity = mongoose.model('Activity', activitySchema);
export default Activity;