import { Request, Response } from 'express';
import Course from '../models/course';
import { z } from 'zod';

const createCourseSchema = z.object({
    title: z.string().min(3),
    description: z.string(),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
    tags: z.array(z.string()).optional(),
});

export const getCourses = async (req: Request, res: Response): Promise<void> => {
    try {
        const courses = await Course.find().select('-modules.lessons.content'); // Exclude heavy content for list view
        res.status(200).json({ courses });
    } catch (error) {
        console.error('Error fetching courses:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getCourseById = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const course = await Course.findById(id);

        if (!course) {
            res.status(404).json({ error: 'Course not found' });
            return;
        }

        res.status(200).json({ course });
    } catch (error) {
        console.error('Error fetching course details:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

export const createSampleCourse = async (req: Request, res: Response): Promise<void> => {
    try {
        const validatedData = createCourseSchema.parse(req.body);

        const newCourse = new Course({
            ...validatedData,
            modules: [
                {
                    title: 'Module 1: Basics',
                    description: 'Getting started',
                    order: 1,
                    lessons: [
                        { title: 'Intro', content: '# Welcome', duration: 5, order: 1 }
                    ]
                }
            ]
        });

        await newCourse.save();
        res.status(201).json({ message: 'Course created', course: newCourse });
    } catch (error) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ error: error.issues });
        } else {
            console.error('Error creating course:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
}
