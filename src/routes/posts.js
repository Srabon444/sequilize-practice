const express = require('express');
const postController = require('../controllers/postController');

const router = express.Router();

// GET /api/posts - Get all posts with filtering and pagination
router.get('/', postController.getAllPosts);

// GET /api/posts/published - Get published posts (using scope)
router.get('/published', postController.getPublishedPosts);

// GET /api/posts/:id - Get post by ID
router.get('/:id', postController.getPostById);

// GET /api/posts/slug/:slug - Get post by slug
router.get('/slug/:slug', postController.getPostBySlug);

// POST /api/posts - Create new post
router.post('/', postController.createPost);

// PUT /api/posts/:id - Update post
router.put('/:id', postController.updatePost);

// PUT /api/posts/:id/publish - Publish a post
router.put('/:id/publish', postController.publishPost);

// DELETE /api/posts/:id - Delete post
router.delete('/:id', postController.deletePost);

// GET /api/posts/:id/comments - Get post comments
router.get('/:id/comments', postController.getPostComments);

// POST /api/posts/:id/comments - Add comment to post
router.post('/:id/comments', postController.addCommentToPost);

module.exports = router;