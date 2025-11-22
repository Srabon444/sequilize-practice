const express = require('express');
const userController = require('../controllers/userController');

const router = express.Router();

// GET /api/users - Get all users with optional filtering and pagination
router.get('/', userController.getAllUsers);

// GET /api/users/:id - Get user by ID
router.get('/:id', userController.getUserById);

// POST /api/users - Create new user
router.post('/', userController.createUser);

// PUT /api/users/:id - Update user
router.put('/:id', userController.updateUser);

// DELETE /api/users/:id - Delete user
router.delete('/:id', userController.deleteUser);

// GET /api/users/:id/posts - Get user's posts
router.get('/:id/posts', userController.getUserPosts);

// POST /api/users/:id/posts - Create post for user
router.post('/:id/posts', userController.createUserPost);

module.exports = router;