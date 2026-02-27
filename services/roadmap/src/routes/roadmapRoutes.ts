import { Router } from 'express';
import { generateRoadmap, getRoadmap, getRoadmapById, getSuggestions, saveRoadmap, getUserRoadmaps, updateRoadmap, deleteRoadmap, getUserProfile, saveUserProfile } from '../controllers/roadmapController';

const router = Router();

router.get('/suggestions', getSuggestions);
router.post('/generate', generateRoadmap);
router.post('/save', saveRoadmap);
router.get('/user/:userId', getUserRoadmaps); // List all roadmaps for user
router.get('/detail/:id', getRoadmapById); // Get a specific roadmap by its ID
router.get('/:userId', getRoadmap); // Latest roadmap (kept for compatibility)
router.patch('/:id', updateRoadmap); // Rename or update progress
router.delete('/:id', deleteRoadmap);
router.get('/profile/:userId', getUserProfile);
router.post('/profile/save', saveUserProfile);

export default router;
