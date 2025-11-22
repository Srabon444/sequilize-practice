const { Op } = require('sequelize');
const db = require('../models');
const { Comment, User, Post } = db;

class CommentService {

  async getAllComments(options = {}) {
    const {
      page = 1,
      limit = 10,
      isApproved,
      userId,
      postId,
      includeAuthor = false,
      includePost = false
    } = options;

    const offset = (page - 1) * limit;
    const where = {};
    const include = [];

    // Approval filter
    if (isApproved !== undefined) {
      where.isApproved = isApproved === 'true' || isApproved === true;
    }

    // User filter
    if (userId) {
      where.userId = userId;
    }

    // Post filter
    if (postId) {
      where.postId = postId;
    }

    // Include author if requested
    if (includeAuthor) {
      include.push({
        model: User,
        as: 'author',
        attributes: ['id', 'firstName', 'lastName', 'email']
      });
    }

    // Include post if requested
    if (includePost) {
      include.push({
        model: Post,
        as: 'post',
        attributes: ['id', 'title', 'slug']
      });
    }

    const { count, rows: comments } = await Comment.findAndCountAll({
      where,
      include,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    });

    return {
      comments,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: count,
        pages: Math.ceil(count / limit)
      }
    };
  }

  async getApprovedComments(options = {}) {
    const { page = 1, limit = 10 } = options;
    const offset = (page - 1) * limit;

    return await Comment.scope('approved').findAll({
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['id', 'firstName', 'lastName']
        },
        {
          model: Post,
          as: 'post',
          attributes: ['id', 'title', 'slug']
        }
      ],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    });
  }

  async getPendingComments(options = {}) {
    const { page = 1, limit = 10 } = options;
    const offset = (page - 1) * limit;

    return await Comment.scope('pending').findAll({
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['id', 'firstName', 'lastName']
        },
        {
          model: Post,
          as: 'post',
          attributes: ['id', 'title', 'slug']
        }
      ],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    });
  }

  async getCommentById(id, options = {}) {
    const { includeAuthor = false, includePost = false } = options;
    const include = [];

    if (includeAuthor) {
      include.push({
        model: User,
        as: 'author',
        attributes: ['id', 'firstName', 'lastName', 'email']
      });
    }

    if (includePost) {
      include.push({
        model: Post,
        as: 'post',
        attributes: ['id', 'title', 'slug', 'content']
      });
    }

    const comment = await Comment.findByPk(id, { include });

    if (!comment) {
      throw new Error(`Comment with ID ${id} not found`);
    }

    return comment;
  }

  async createComment(commentData) {
    const { content, userId, postId } = commentData;

    // Check if user exists
    const user = await User.findByPk(userId);
    if (!user) {
      throw new Error(`User with ID ${userId} does not exist`);
    }

    // Check if post exists
    const post = await Post.findByPk(postId);
    if (!post) {
      throw new Error(`Post with ID ${postId} does not exist`);
    }

    return await Comment.create({
      content,
      userId,
      postId
    });
  }

  async updateComment(id, updateData) {
    const comment = await Comment.findByPk(id);

    if (!comment) {
      throw new Error(`Comment with ID ${id} not found`);
    }

    return await comment.update(updateData);
  }

  async approveComment(id) {
    const comment = await Comment.findByPk(id);

    if (!comment) {
      throw new Error(`Comment with ID ${id} not found`);
    }

    // Business logic for approving
    comment.isApproved = true;
    return await comment.save();
  }

  async deleteComment(id) {
    const comment = await Comment.findByPk(id);

    if (!comment) {
      throw new Error(`Comment with ID ${id} not found`);
    }

    await comment.destroy();
    return { message: 'Comment deleted successfully' };
  }
}

module.exports = new CommentService();