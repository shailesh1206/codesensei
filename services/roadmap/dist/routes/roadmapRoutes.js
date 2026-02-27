"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const roadmapController_1 = require("../controllers/roadmapController");
const router = (0, express_1.Router)();
router.get('/suggestions', roadmapController_1.getSuggestions);
router.post('/generate', roadmapController_1.generateRoadmap);
router.post('/save', roadmapController_1.saveRoadmap);
router.get('/user/:userId', roadmapController_1.getUserRoadmaps); // List all roadmaps for user
router.get('/detail/:id', roadmapController_1.getRoadmapById); // Get a specific roadmap by its ID
router.get('/:userId', roadmapController_1.getRoadmap); // Latest roadmap (kept for compatibility)
router.patch('/:id', roadmapController_1.updateRoadmap); // Rename or update progress
router.delete('/:id', roadmapController_1.deleteRoadmap);
router.get('/profile/:userId', roadmapController_1.getUserProfile);
router.post('/profile/save', roadmapController_1.saveUserProfile);
exports.default = router;
