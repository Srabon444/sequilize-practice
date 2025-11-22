const express = require('express');
const commentController = require('../controllers/commentController');

const router = express.Router();

// GET /api/comments - Get all comments with filtering and pagination
router.get('/', commentController.getAllComments);

// GET /api/comments/approved - Get approved comments (using scope)
router.get('/approved', commentController.getApprovedComments);

// GET /api/comments/pending - Get pending comments (using scope)
router.get('/pending', commentController.getPendingComments);

// GET /api/comments/:id - Get comment by ID
router.get('/:id', commentController.getCommentById);

// POST /api/comments - Create new comment
router.post('/', commentController.createComment);

// PUT /api/comments/:id - Update comment
router.put('/:id', commentController.updateComment);

// PUT /api/comments/:id/approve - Approve a comment
router.put('/:id/approve', commentController.approveComment);

// DELETE /api/comments/:id - Delete comment
router.delete('/:id', commentController.deleteComment);

module.exports = router;