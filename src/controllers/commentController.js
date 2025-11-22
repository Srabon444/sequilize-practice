const commentService = require('../services/commentService');

class CommentController {

  async getAllComments(req, res, next) {
    try {
      const {
        page,
        limit,
        isApproved,
        userId,
        postId,
        includeAuthor,
        includePost
      } = req.query;

      const options = {
        page,
        limit,
        isApproved,
        userId,
        postId,
        includeAuthor: includeAuthor === 'true',
        includePost: includePost === 'true'
      };

      const result = await commentService.getAllComments(options);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getApprovedComments(req, res, next) {
    try {
      const { page, limit } = req.query;
      const comments = await commentService.getApprovedComments({ page, limit });
      res.json({ comments });
    } catch (error) {
      next(error);
    }
  }

  async getPendingComments(req, res, next) {
    try {
      const { page, limit } = req.query;
      const comments = await commentService.getPendingComments({ page, limit });
      res.json({ comments });
    } catch (error) {
      next(error);
    }
  }

  async getCommentById(req, res, next) {
    try {
      const { includeAuthor, includePost } = req.query;
      
      const options = {
        includeAuthor: includeAuthor === 'true',
        includePost: includePost === 'true'
      };

      const comment = await commentService.getCommentById(req.params.id, options);
      res.json({ comment });
    } catch (error) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          error: 'Comment not found',
          message: error.message
        });
      }
      next(error);
    }
  }

  async createComment(req, res, next) {
    try {
      const comment = await commentService.createComment(req.body);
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

  async updateComment(req, res, next) {
    try {
      const comment = await commentService.updateComment(req.params.id, req.body);
      res.json({
        message: 'Comment updated successfully',
        comment
      });
    } catch (error) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          error: 'Comment not found',
          message: error.message
        });
      }
      next(error);
    }
  }

  async approveComment(req, res, next) {
    try {
      const comment = await commentService.approveComment(req.params.id);
      res.json({
        message: 'Comment approved successfully',
        comment
      });
    } catch (error) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          error: 'Comment not found',
          message: error.message
        });
      }
      next(error);
    }
  }

  async deleteComment(req, res, next) {
    try {
      const result = await commentService.deleteComment(req.params.id);
      res.json(result);
    } catch (error) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          error: 'Comment not found',
          message: error.message
        });
      }
      next(error);
    }
  }
}

module.exports = new CommentController();