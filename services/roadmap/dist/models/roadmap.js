"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importStar(require("mongoose"));
const RoadmapSchema = new mongoose_1.Schema({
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
exports.default = mongoose_1.default.model('Roadmap', RoadmapSchema);
