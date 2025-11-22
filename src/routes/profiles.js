const express = require('express');
const profileController = require('../controllers/profileController');

const router = express.Router();

// GET /api/profiles - Get all profiles with filtering and pagination
router.get('/', profileController.getAllProfiles);

// GET /api/profiles/:id - Get profile by ID
router.get('/:id', profileController.getProfileById);

// GET /api/profiles/user/:userId - Get profile by user ID
router.get('/user/:userId', profileController.getProfileByUserId);

// POST /api/profiles - Create new profile
router.post('/', profileController.createProfile);

// PUT /api/profiles/:id - Update profile
router.put('/:id', profileController.updateProfile);

// PUT /api/profiles/:id/preferences - Update profile preferences
router.put('/:id/preferences', profileController.updateProfilePreference);

// PUT /api/profiles/:id/social-media - Add/update social media links
router.put('/:id/social-media', profileController.addSocialMediaLink);

// DELETE /api/profiles/:id - Delete profile
router.delete('/:id', profileController.deleteProfile);

module.exports = router;