import mongoose, { Schema, Document } from 'mongoose';

export interface IRoadmap extends Document {
    userId: string;
    goal: string;
    targetCourse: string;
    skillLevel: 'beginner' | 'intermediate' | 'advanced';
    roadmapType: 'curated' | 'personalized';
    category: string; // e.g., "Web Development", "Python", "Data Science"
    customTitle?: string; // User-defined name
    progress: number; // 0-100
    comparisonMetrics: {
        totalDuration: string;
        weeklyTime: string;
        modulesCount: number;
        hasProjects: boolean;
        finalOutcome: string;
        bestFor: string;
    };
    onboardingAnswers?: {
        currentStatus: string;
        primaryGoal: string[];
        learningReason: string;
        currentLevel: string;
        relatedBackground: string[];
        dailyTime: string;
        targetDuration: string;
        studyDays: string[];
        learningStyle: string[];
    };
    modules: {
        week: string; // e.g., "Week 1-2"
        title: string;
        description: string;
        topics: {
            name: string;
            description?: string; // Enhanced description for learning
            subtopics: string[];
            learningObjectives: string[];
            estimatedTime: string;
            practiceTask: string;
            resources?: { title: string; type: string; url: string }[]; // Links to docs/videos
        }[];
        assignments?: string[];
        quizzes?: {
            question: string;
            options: string[];
            answer: string;
            explanation: string;
        }[];
        miniProject?: {
            title: string;
            description: string;
        };
        status: 'locked' | 'unlocked' | 'in_progress' | 'completed';
    }[];
    finalProject?: {
        title: string;
        description: string;
    };
    createdAt: Date;
    updatedAt: Date;
}

const RoadmapSchema: Schema = new Schema({
    userId: { type: String, required: true },
    goal: { type: String, required: true },
    targetCourse: { type: String, required: true },
    skillLevel: { type: String, required: true, enum: ['beginner', 'intermediate', 'advanced'] },
    totalDuration: { type: String },
    roadmapType: { type: String, enum: ['curated', 'personalized'], default: 'personalized' },
    category: { type: String, default: 'General' },
    customTitle: { type: String },
    progress: { type: Number, default: 0 },
    comparisonMetrics: {
        totalDuration: { type: String },
        weeklyTime: { type: String },
        modulesCount: { type: Number },
        hasProjects: { type: Boolean },
        finalOutcome: { type: String },
        bestFor: { type: String }
    },
    onboardingAnswers: {
        currentStatus: { type: String },
        primaryGoal: { type: [String] },
        learningReason: { type: String },
        currentLevel: { type: String },
        relatedBackground: { type: [String] },
        dailyTime: { type: String },
        targetDuration: { type: String },
        studyDays: { type: [String] },
        learningStyle: { type: [String] }
    },
    modules: [{
        week: { type: String },
        title: { type: String, required: true },
        description: { type: String },
        topics: [{
            name: { type: String },
            description: { type: String },
            subtopics: [{ type: String }],
            learningObjectives: [{ type: String }],
            estimatedTime: { type: String },
            practiceTask: { type: String },
            resources: [{
                title: { type: String },
                type: { type: String },
                url: { type: String }
            }]
        }],
        assignments: [{ type: String }],
        quizzes: [{
            question: { type: String },
            options: [{ type: String }],
            answer: { type: String },
            explanation: { type: String }
        }],
        miniProject: {
            title: { type: String },
            description: { type: String }
        },
        status: { type: String, enum: ['locked', 'unlocked', 'in_progress', 'completed'], default: 'locked' }
    }],
    finalProject: {
        title: { type: String },
        description: { type: String }
    },
}, { timestamps: true });

export default mongoose.model<IRoadmap>('Roadmap', RoadmapSchema);
