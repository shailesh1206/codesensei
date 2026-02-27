import mongoose, { Schema, Document } from 'mongoose';

export interface IUserProfile extends Document {
    userId: string;
    currentStatus: string;
    primaryGoal: string[];
    learningReason: string;
    currentLevel: string;
    relatedBackground: string[];
    dailyTime: string;
    targetDuration: string;
    studyDays: string[];
    learningStyle: string[];
    createdAt: Date;
    updatedAt: Date;
}

const UserProfileSchema: Schema = new Schema({
    userId: { type: String, required: true, unique: true },
    currentStatus: { type: String, required: true },
    primaryGoal: { type: [String], required: true },
    learningReason: { type: String, required: true },
    currentLevel: { type: String, required: true },
    relatedBackground: { type: [String], required: true },
    dailyTime: { type: String, required: true },
    targetDuration: { type: String, required: true },
    studyDays: { type: [String], required: true },
    learningStyle: { type: [String], required: true }
}, { timestamps: true });

export default mongoose.model<IUserProfile>('UserProfile', UserProfileSchema);
