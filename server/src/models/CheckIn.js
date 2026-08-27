import mongoose from 'mongoose';
const checkInSchema = new mongoose.Schema({ habitId: { type: mongoose.Schema.Types.ObjectId, ref: 'Habit', required: true }, userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, checkedAtUtc: { type: Date, required: true }, localDate: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ } }, { timestamps: true });
checkInSchema.index({ habitId: 1, localDate: 1 }, { unique: true });
checkInSchema.index({ habitId: 1, localDate: -1 });
export default mongoose.model('CheckIn', checkInSchema);
