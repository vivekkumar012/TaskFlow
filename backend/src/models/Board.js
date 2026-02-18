import mongoose from "mongoose";

const boardSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  background: { type: String, default: '#0079BF' },
}, { timestamps: true });

boardSchema.index({ owner: 1 });
boardSchema.index({ members: 1 });

const Board = mongoose.model('Board', boardSchema);
export default Board;