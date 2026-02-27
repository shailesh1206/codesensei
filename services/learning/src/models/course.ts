import mongoose, { Schema, Document } from 'mongoose';

export interface ILesson {
    title: string;
    content: string; // Markdown or HTML
    videoUrl?: string;
    duration: number; // in minutes
    order: number;
}

export interface IModule {
    title: string;
    description: string;
    order: number;
    lessons: ILesson[];
}

export interface ICourse extends Document {
    title: string;
    description: string;
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    tags: string[];
    modules: IModule[];
    createdAt: Date;
    updatedAt: Date;
}

const LessonSchema: Schema = new Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    videoUrl: { type: String },
    duration: { type: Number, default: 5 },
    order: { type: Number, required: true }
});

const ModuleSchema: Schema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    order: { type: Number, required: true },
    lessons: [LessonSchema]
});

const CourseSchema: Schema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'], required: true },
    tags: [{ type: String }],
    modules: [ModuleSchema]
}, { timestamps: true });

export default mongoose.model<ICourse>('Course', CourseSchema);
