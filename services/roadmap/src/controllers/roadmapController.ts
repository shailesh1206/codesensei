import { Request, Response } from 'express';
import Roadmap from '../models/roadmap';
import CuratedRoadmap from '../models/curatedRoadmap';
import UserProfile from '../models/userProfile';
import { z } from 'zod';
import OpenAI from 'openai';
import mongoose from 'mongoose';

const openai = process.env.OPENAI_API_KEY ? new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
}) : null;

if (!openai) {
    console.warn('WARNING: OPENAI_API_KEY is not set. AI-powered suggestions will be disabled.');
}

const searchSchema = z.object({
    q: z.string().min(1),
});

const generateSchema = z.object({
    userId: z.string().uuid(),
    courseTitle: z.string().min(2),
    answers: z.object({
        currentStatus: z.string(),
        primaryGoal: z.array(z.string()),
        learningReason: z.string(),
        currentLevel: z.string(),
        relatedBackground: z.array(z.string()),
        dailyTime: z.string(),
        targetDuration: z.string(),
        studyDays: z.array(z.string()),
        learningStyle: z.array(z.string()),
    }),
});

export const generateRoadmap = async (req: Request, res: Response): Promise<void> => {
    try {
        const validatedData = generateSchema.parse(req.body);

        if (!openai) {
            res.status(500).json({ error: 'AI Service unavailable' });
            return;
        }

        // 1. Fetch Curated Industry Roadmap from DB (Neutral Platform)
        // For now, we search by course title. If not found, we'll generate a "standard" one with AI.
        let curated = await CuratedRoadmap.findOne({ targetCourse: new RegExp(validatedData.courseTitle, 'i') });

        // 2. Generate Personalized Roadmap with AI
        const personalizedPrompt = `
You are a professional curriculum designer for a premium global learning platform.

Your task is to generate a clean, structured, professional course roadmap for:
COURSE: ${validatedData.courseTitle}

USER PROFILE OVERVIEW:
Status: ${validatedData.answers.currentStatus}
Goal(s): ${validatedData.answers.primaryGoal.join(', ')}
Reason: ${validatedData.answers.learningReason}
Level: ${validatedData.answers.currentLevel}
Background: ${validatedData.answers.relatedBackground.join(', ')}
Time Commitment: ${validatedData.answers.dailyTime} per day
Target Duration: ${validatedData.answers.targetDuration}

IMPORTANT RULES:
1. Output must look like a premium platform roadmap (e.g., Coursera, Udemy).
2. Do NOT mention quizzes, tests, mastery checks, or evaluations.
3. Do NOT explain anything outside the JSON.
4. Do NOT add teaching instructions.
5. Output must be structured JSON only.
6. Keep module titles short and professional.
7. Keep topic/lesson titles clear and simple.
8. Organize from foundational concepts to advanced topics.
9. Group lessons logically inside modules.
10. Each module description must summarize what skills the learner will gain in 1–2 professional sentences.

STRUCTURE FORMAT (Follow this exact schema):
{
  "title": "Highly professional 3-5 word title for this roadmap",
  "totalDuration": "X Weeks",
  "comparisonMetrics": {
    "totalDuration": "X Weeks",
    "weeklyTime": "X hours",
    "modulesCount": 10,
    "hasProjects": false,
    "finalOutcome": "Professional Portfolio",
    "bestFor": "Working Professionals"
  },
  "modules": [
    {
      "week": "Week 1-2",
      "title": "Module Title",
      "description": "Summarize what skills the learner will gain in 1–2 professional sentences.",
      "topics": [
        {
          "name": "Topic/Lesson Name",
          "description": "Detailed 2-3 sentence explanation of the professional concept.",
          "subtopics": ["Sub 1", "Sub 2"],
          "learningObjectives": ["Obj 1"],
          "estimatedTime": "X hours"
        }
      ]
    }
  ],
  "finalProject": { "title": "Capstone Project", "description": "Large real-world project" }
}

LOGIC RULES:
- First module must contain complete fundamentals.
- Middle modules must contain applied concepts.
- Final modules must contain real-world implementation.
- Keep naming professional and minimal.
- Avoid unnecessary complexity.
- Maintain logical progression.
- Do NOT output practice tasks or quizzes.
        `;

        const personalizedCompletion = await openai.chat.completions.create({
            model: "gpt-4-turbo-preview",
            messages: [
                { role: "system", content: "You are a specialized career architect. Return ONLY valid JSON. No platform names." },
                { role: "user", content: personalizedPrompt }
            ],
            response_format: { type: "json_object" }
        });

        const personalizedData = JSON.parse(personalizedCompletion.choices[0].message.content || '{}');

        // 3. If no curated roadmap in DB, generate a "Standard Industry" one with AI too
        if (!curated) {
            const standardPrompt = `
You are a professional curriculum designer for a premium global learning platform.

Your task is to generate a clean, structured, premium course roadmap for:
COURSE: ${validatedData.courseTitle}

IMPORTANT RULES:
1. Output must look like an industry-standard premium platform roadmap (neutral, no brand names).
2. Do NOT mention quizzes, tests, mastery checks, or practice tasks.
3. Do NOT explain anything outside the JSON.
4. Output must be structured JSON only.
5. Keep module titles short and professional.
6. Organize from foundational concepts to advanced topics.
7. Each module description must summarize what skills the learner will gain in 1–2 professional sentences.

STRUCTURE FORMAT (Follow this exact schema):
{
  "title": "Industry Standard [Course Name] Track",
  "totalDuration": "X Weeks",
  "comparisonMetrics": {
    "totalDuration": "X Weeks",
    "weeklyTime": "X hours",
    "modulesCount": 10,
    "hasProjects": false,
    "finalOutcome": "Industry Certification Readiness",
    "bestFor": "Anyone seeking core proficiency"
  },
  "modules": [
    {
      "week": "Week 1",
      "title": "Module Title",
      "description": "Summarize what skills the learner will gain in 1–2 professional sentences.",
      "topics": [
        { 
          "name": "Topic/Lesson Title", 
          "description": "Detailed clear explanation.",
          "subtopics": ["Concept 1", "Concept 2"], 
          "learningObjectives": ["Objective 1"], 
          "estimatedTime": "1h"
        }
      ]
    }
  ],
  "finalProject": { "title": "Capstone Project", "description": "Large industry project" }
}

LOGIC RULES:
- First module must contain complete fundamentals.
- Middle modules must contain applied concepts.
- Final modules must contain real-world implementation.
- Keep naming professional and minimal.
- Avoid unnecessary complexity.
- Maintain logical progression.
- Do NOT output practice tasks or quizzes.
            `;
            const standardCompletion = await openai.chat.completions.create({
                model: "gpt-4-turbo-preview",
                messages: [
                    { role: "system", content: "You are a technical curriculum expert. Return ONLY valid JSON. No platform names." },
                    { role: "user", content: standardPrompt }
                ],
                response_format: { type: "json_object" }
            });
            const standardData = JSON.parse(standardCompletion.choices[0].message.content || '{}');

            // Create a virtual Curated roadmap object
            curated = new CuratedRoadmap({
                targetCourse: validatedData.courseTitle,
                title: `Industry Standard ${validatedData.courseTitle} Track`,
                description: `Standard market-aligned curriculum for ${validatedData.courseTitle}.`,
                skillLevel: 'beginner',
                totalDuration: standardData.totalDuration,
                comparisonMetrics: standardData.comparisonMetrics,
                modules: standardData.modules,
                finalProject: standardData.finalProject
            }) as any;
        }

        res.status(200).json({
            success: true,
            options: {
                curated: curated ? {
                    ...(curated instanceof mongoose.Document ? curated.toObject() : (curated as any)),
                    roadmapType: 'curated',
                    onboardingAnswers: validatedData.answers
                } : null,
                personalized: {
                    ...personalizedData,
                    roadmapType: 'personalized',
                    targetCourse: validatedData.courseTitle,
                    onboardingAnswers: validatedData.answers
                }
            }
        });
    } catch (error) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ error: error.issues });
        } else {
            console.error('Error generating roadmap:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
};

const inferCategory = (title: string): string => {
    const t = title.toLowerCase();
    if (t.includes('python') || t.includes('django') || t.includes('flask')) return 'Python';
    if (t.includes('web') || t.includes('react') || t.includes('next.js') || t.includes('frontend') || t.includes('backend') || t.includes('javascript') || t.includes('typescript')) return 'Web Development';
    if (t.includes('data') || t.includes('analysis') || t.includes('analytics') || t.includes('numpy') || t.includes('pandas')) return 'Data Science';
    if (t.includes('ui') || t.includes('ux') || t.includes('design') || t.includes('figma')) return 'UI/UX';
    if (t.includes('ai') || t.includes('machine') || t.includes('intelligence') || t.includes('neural') || t.includes('tensor')) return 'AI / Machine Learning';
    return 'General';
};

export const saveRoadmap = async (req: Request, res: Response): Promise<void> => {
    try {
        const { userId, roadmapData, customTitle } = req.body;

        const newRoadmap = new Roadmap({
            userId,
            goal: roadmapData.goal || roadmapData.comparisonMetrics?.finalOutcome || 'Learning Goal',
            targetCourse: roadmapData.targetCourse,
            customTitle: customTitle || roadmapData.title || `My ${roadmapData.targetCourse} Journey`,
            category: inferCategory(roadmapData.targetCourse || roadmapData.title || ''),
            skillLevel: roadmapData.skillLevel || 'beginner',
            totalDuration: roadmapData.totalDuration,
            roadmapType: roadmapData.roadmapType,
            comparisonMetrics: roadmapData.comparisonMetrics,
            onboardingAnswers: roadmapData.onboardingAnswers,
            progress: 0,
            modules: (roadmapData.modules || []).map((m: any, i: number) => ({
                ...m,
                status: i === 0 ? 'unlocked' : 'locked'
            })),
            finalProject: roadmapData.finalProject || { title: 'Final Project', description: 'Complete your learning journey with a final project.' },
        });

        await newRoadmap.save();

        res.status(201).json({
            success: true,
            message: 'Roadmap saved successfully',
            roadmap: newRoadmap
        });
    } catch (error) {
        console.error('Error saving roadmap:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getUserRoadmaps = async (req: Request, res: Response): Promise<void> => {
    try {
        const { userId } = req.params;
        const roadmaps = await Roadmap.find({ userId }).sort({ updatedAt: -1 });
        res.status(200).json({ success: true, roadmaps });
    } catch (error) {
        console.error('Error fetching user roadmaps:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const updateRoadmap = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const roadmap = await Roadmap.findByIdAndUpdate(id, updates, { new: true });
        if (!roadmap) {
            res.status(404).json({ error: 'Roadmap not found' });
            return;
        }

        res.status(200).json({ success: true, roadmap });
    } catch (error) {
        console.error('Error updating roadmap:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const deleteRoadmap = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const roadmap = await Roadmap.findByIdAndDelete(id);
        if (!roadmap) {
            res.status(404).json({ error: 'Roadmap not found' });
            return;
        }

        res.status(200).json({ success: true, message: 'Roadmap deleted successfully' });
    } catch (error) {
        console.error('Error deleting roadmap:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getRoadmap = async (req: Request, res: Response): Promise<void> => {
    try {
        const { userId } = req.params;
        const roadmap = await Roadmap.find({ userId }).sort({ createdAt: -1 }).limit(1);

        if (!roadmap || roadmap.length === 0) {
            res.status(404).json({ error: 'Roadmap not found for this user' });
            return;
        }

        res.status(200).json({ roadmap: roadmap[0] });
    } catch (error) {
        console.error('Error fetching roadmap:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getRoadmapById = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const roadmap = await Roadmap.findById(id);

        if (!roadmap) {
            res.status(404).json({ error: 'Roadmap not found' });
            return;
        }

        res.status(200).json({ roadmap });
    } catch (error) {
        console.error('Error fetching roadmap by ID:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getSuggestions = async (req: Request, res: Response): Promise<void> => {
    try {
        const { q } = searchSchema.parse(req.query);

        if (!openai) {
            res.status(200).json({ success: true, suggestions: [], message: 'AI search is currently disabled (missing API key).' });
            return;
        }

        // Rely purely on AI for dynamic, non-hardcoded suggestions
        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: "You are an expert learning mentor. Suggest 5-8 real-world, high-quality course tracks based on the user query. Do NOT mention specific platform names (Udemy, Coursera, etc.). Use neutral names like 'Professional Track' or 'Industry Bootcamp'. Do NOT suggest any database-related courses. Focus on core programming, logic, UI/UX, and cloud. Format as a JSON object with a 'suggestions' key containing an array of objects: { \"suggestions\": [{ \"title\": \"...\", \"description\": \"...\", \"difficulty\": \"Beginner|Intermediate|Advanced\", \"platform\": \"Industry-standard curriculum\" }] }."
                },
                {
                    role: "user",
                    content: `User is searching for: ${q}`
                }
            ],
            response_format: { type: "json_object" }
        });

        const content = completion.choices[0].message.content;
        console.log('AI Suggestion Content:', content);

        let aiSuggestions: any[] = [];
        if (content) {
            const parsed = JSON.parse(content);
            aiSuggestions = parsed.suggestions || parsed.courses || [];
        }

        res.status(200).json({
            success: true,
            suggestions: aiSuggestions
        });
    } catch (error) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ error: error.issues });
        } else {
            console.error('Error getting suggestions:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
};

const userProfileSchema = z.object({
    userId: z.string().uuid(),
    currentStatus: z.string(),
    primaryGoal: z.array(z.string()),
    learningReason: z.string(),
    currentLevel: z.string(),
    relatedBackground: z.array(z.string()),
    dailyTime: z.string(),
    targetDuration: z.string(),
    studyDays: z.array(z.string()),
    learningStyle: z.array(z.string()),
});

export const saveUserProfile = async (req: Request, res: Response): Promise<void> => {
    try {
        const validatedData = userProfileSchema.parse(req.body);

        let profile = await UserProfile.findOne({ userId: validatedData.userId });

        if (profile) {
            Object.assign(profile, validatedData);
            await profile.save();
        } else {
            profile = new UserProfile(validatedData);
            await profile.save();
        }

        res.status(200).json({ success: true, profile });
    } catch (error) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ error: error.issues });
        } else {
            console.error('Error saving user profile:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
};

export const getUserProfile = async (req: Request, res: Response): Promise<void> => {
    try {
        const { userId } = req.params;
        const profile = await UserProfile.findOne({ userId });

        if (!profile) {
            res.status(404).json({ error: 'User profile not found' });
            return;
        }

        res.status(200).json({ success: true, profile });
    } catch (error) {
        console.error('Error fetching user profile:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
