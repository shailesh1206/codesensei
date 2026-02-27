import { Router } from 'express';
import { getCourses, getCourseById, createSampleCourse } from '../controllers/courseController';

const router = Router();

router.get('/', getCourses);
router.post('/sample', createSampleCourse);
router.get('/:id', getCourseById);

export default router;
