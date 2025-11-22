const { Op } = require('sequelize');
const db = require('../models');
const { Post, User, Comment } = db;

class PostService {

  async getAllPosts(options = {}) {
    const {
      page = 1,
      limit = 10,
      status,
      search,
      tag,
      userId,
      includeAuthor = false,
      includeComments = false
    } = options;

    const offset = (page - 1) * limit;
    const where = {};
    const include = [];

    // Status filter
    if (status) {
      where.status = status;
    }

    // User filter
    if (userId) {
      where.userId = userId;
    }

    // Search filter
    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { content: { [Op.iLike]: `%${search}%` } }
      ];
    }

    // Tag filter
    if (tag) {
      where.tags = {
        [Op.contains]: [tag]
      };
    }

    // Include author if requested
    if (includeAuthor) {
      include.push({
        model: User,
        as: 'author',
        attributes: ['id', 'firstName', 'lastName', 'email']
      });
    }

    // Include comments if requested
    if (includeComments) {
      include.push({
        model: Comment,
        as: 'comments',
        include: [{
          model: User,
          as: 'author',
          attributes: ['id', 'firstName', 'lastName']
        }]
      });
    }

    const { count, rows: posts } = await Post.findAndCountAll({
      where,
      include,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    });

    return {
      posts,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: count,
        pages: Math.ceil(count / limit)
      }
    };
  }

  async getPublishedPosts(options = {}) {
    const { page = 1, limit = 10 } = options;
    const offset = (page - 1) * limit;

    return await Post.scope('published').findAll({
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['id', 'firstName', 'lastName']
        }
      ],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['publishedAt', 'DESC']]
    });
  }

  async getPostById(id, options = {}) {
    const { includeAuthor = false, includeComments = false } = options;
    const include = [];

    if (includeAuthor) {
      include.push({
        model: User,
        as: 'author',
        attributes: ['id', 'firstName', 'lastName', 'email']
      });
    }

    if (includeComments) {
      include.push({
        model: Comment,
        as: 'comments',
        include: [{
          model: User,
          as: 'author',
          attributes: ['id', 'firstName', 'lastName']
        }]
      });
    }

    const post = await Post.findByPk(id, { include });

    if (!post) {
      throw new Error(`Post with ID ${id} not found`);
    }

    return post;
  }

  async getPostBySlug(slug) {
    const post = await Post.findOne({ where: { slug } });

    if (!post) {
      throw new Error(`Post with slug '${slug}' not found`);
    }

    // Increment view count
    await post.increment('viewCount');

    return post;
  }

  async createPost(postData) {
    const { title, content, slug, status, tags, userId } = postData;

    // Check if user exists
    const user = await User.findByPk(userId);
    if (!user) {
      throw new Error(`User with ID ${userId} does not exist`);
    }

    // Check if slug already exists
    const existingPost = await Post.findOne({ where: { slug } });
    if (existingPost) {
      throw new Error('Slug already exists');
    }

    return await Post.create({
      title,
      content,
      slug,
      status,
      tags: tags || [],
      userId
    });
  }

  async updatePost(id, updateData) {
    const post = await Post.findByPk(id);

    if (!post) {
      throw new Error(`Post with ID ${id} not found`);
    }

    // If slug is being updated, check for uniqueness
    if (updateData.slug && updateData.slug !== post.slug) {
      const existingPost = await Post.findOne({ where: { slug: updateData.slug } });
      if (existingPost) {
        throw new Error('Slug already exists');
      }
    }

    return await post.update(updateData);
  }

  async publishPost(id) {
    const post = await Post.findByPk(id);

    if (!post) {
      throw new Error(`Post with ID ${id} not found`);
    }

    // Business logic for publishing
    post.status = 'published';
    if (!post.publishedAt) {
      post.publishedAt = new Date();
    }
    
    return await post.save();
  }

  async deletePost(id) {
    const post = await Post.findByPk(id);

    if (!post) {
      throw new Error(`Post with ID ${id} not found`);
    }

    await post.destroy();
    return { message: 'Post deleted successfully' };
  }

  async getPostComments(postId, options = {}) {
    const { isApproved } = options;
    const where = { postId };

    if (isApproved !== undefined) {
      where.isApproved = isApproved === 'true' || isApproved === true;
    }

    return await Comment.findAll({
      where,
      include: [{
        model: User,
        as: 'author',
        attributes: ['id', 'firstName', 'lastName']
      }],
      order: [['createdAt', 'DESC']]
    });
  }

  async addCommentToPost(postId, commentData) {
    const { content, userId } = commentData;

    // Check if post exists
    const post = await Post.findByPk(postId);
    if (!post) {
      throw new Error(`Post with ID ${postId} does not exist`);
    }

    // Check if user exists
    const user = await User.findByPk(userId);
    if (!user) {
      throw new Error(`User with ID ${userId} does not exist`);
    }

    return await Comment.create({
      content,
      userId,
      postId
    });
  }
}

module.exports = new PostService();