import mongoose, { Schema, Document } from 'mongoose';

export interface ICourse extends Document {
    title: string;
    description: string;
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
    platform: string;
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
}

const CourseSchema: Schema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    difficulty: { type: String, required: true, enum: ['Beginner', 'Intermediate', 'Advanced'] },
    platform: { type: String, required: true },
    tags: [{ type: String }],
}, { timestamps: true });

// Index for search
CourseSchema.index({ title: 'text', description: 'text', tags: 'text' });

export default mongoose.model<ICourse>('Course', CourseSchema);
