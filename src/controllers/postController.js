const postService = require('../services/postService');

class PostController {

  async getAllPosts(req, res, next) {
    try {
      const {
        page,
        limit,
        status,
        search,
        tag,
        userId,
        includeAuthor,
        includeComments
      } = req.query;

      const options = {
        page,
        limit,
        status,
        search,
        tag,
        userId,
        includeAuthor: includeAuthor === 'true',
        includeComments: includeComments === 'true'
      };

      const result = await postService.getAllPosts(options);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getPublishedPosts(req, res, next) {
    try {
      const { page, limit } = req.query;
      const posts = await postService.getPublishedPosts({ page, limit });
      res.json({ posts });
    } catch (error) {
      next(error);
    }
  }

  async getPostById(req, res, next) {
    try {
      const { includeAuthor, includeComments } = req.query;
      
      const options = {
        includeAuthor: includeAuthor === 'true',
        includeComments: includeComments === 'true'
      };

      const post = await postService.getPostById(req.params.id, options);
      res.json({ post });
    } catch (error) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          error: 'Post not found',
          message: error.message
        });
      }
      next(error);
    }
  }

  async getPostBySlug(req, res, next) {
    try {
      const post = await postService.getPostBySlug(req.params.slug);
      res.json({ post });
    } catch (error) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          error: 'Post not found',
          message: error.message
        });
      }
      next(error);
    }
  }

  async createPost(req, res, next) {
    try {
      const post = await postService.createPost(req.body);
      res.status(201).json({
        message: 'Post created successfully',
        post
      });
    } catch (error) {
      if (error.message.includes('does not exist')) {
        return res.status(400).json({
          error: 'Invalid user',
          message: error.message
        });
      }
      if (error.message.includes('Slug already exists')) {
        return res.status(409).json({
          error: 'Duplicate Entry',
          message: error.message
        });
      }
      next(error);
    }
  }

  async updatePost(req, res, next) {
    try {
      const post = await postService.updatePost(req.params.id, req.body);
      res.json({
        message: 'Post updated successfully',
        post
      });
    } catch (error) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          error: 'Post not found',
          message: error.message
        });
      }
      if (error.message.includes('Slug already exists')) {
        return res.status(409).json({
          error: 'Duplicate Entry',
          message: error.message
        });
      }
      next(error);
    }
  }

  async publishPost(req, res, next) {
    try {
      const post = await postService.publishPost(req.params.id);
      res.json({
        message: 'Post published successfully',
        post
      });
    } catch (error) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          error: 'Post not found',
          message: error.message
        });
      }
      next(error);
    }
  }

  async deletePost(req, res, next) {
    try {
      const result = await postService.deletePost(req.params.id);
      res.json(result);
    } catch (error) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          error: 'Post not found',
          message: error.message
        });
      }
      next(error);
    }
  }

  async getPostComments(req, res, next) {
    try {
      const { isApproved } = req.query;
      const comments = await postService.getPostComments(req.params.id, { isApproved });
      res.json({ comments });
    } catch (error) {
      next(error);
    }
  }

  async addCommentToPost(req, res, next) {
    try {
      const comment = await postService.addCommentToPost(req.params.id, req.body);
      res.status(201).json({
        message: 'Comment created successfully',
        comment
      });
    } catch (error) {
      if (error.message.includes('does not exist')) {
        return res.status(400).json({
          error: 'Invalid reference',
          message: error.message
        });
      }
      next(error);
    }
  }
}

module.exports = new PostController();