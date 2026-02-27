import mongoose, { Schema, Document } from 'mongoose';

export interface ICuratedRoadmap extends Document {
    targetCourse: string; // Course name e.g. "Python"
    title: string;
    description: string;
    skillLevel: 'beginner' | 'intermediate' | 'advanced';
    totalDuration: string;
    comparisonMetrics: {
        totalDuration: string;
        weeklyTime: string;
        modulesCount: number;
        hasProjects: boolean;
        finalOutcome: string;
        bestFor: string;
    };
    modules: {
        week: string;
        title: string;
        description: string;
        topics: {
            name: string;
            subtopics: string[];
            learningObjectives: string[];
            estimatedTime: string;
            practiceTask: string;
        }[];
        assignments?: string[];
        miniProject?: {
            title: string;
            description: string;
        };
    }[];
    finalProject?: {
        title: string;
        description: string;
    };
}

const CuratedRoadmapSchema: Schema = new Schema({
    targetCourse: { type: String, required: true, index: true },
    title: { type: String, required: true },
    description: { type: String },
    skillLevel: { type: String, required: true, enum: ['beginner', 'intermediate', 'advanced'] },
    totalDuration: { type: String },
    comparisonMetrics: {
        totalDuration: { type: String },
        weeklyTime: { type: String },
        modulesCount: { type: Number },
        hasProjects: { type: Boolean },
        finalOutcome: { type: String },
        bestFor: { type: String }
    },
    modules: [{
        week: { type: String },
        title: { type: String, required: true },
        description: { type: String },
        topics: [{
            name: { type: String },
            subtopics: [{ type: String }],
            learningObjectives: [{ type: String }],
            estimatedTime: { type: String },
            practiceTask: { type: String }
        }],
        assignments: [{ type: String }],
        miniProject: {
            title: { type: String },
            description: { type: String }
        }
    }],
    finalProject: {
        title: { type: String },
        description: { type: String }
    }
}, { timestamps: true });

export default mongoose.model<ICuratedRoadmap>('CuratedRoadmap', CuratedRoadmapSchema);
