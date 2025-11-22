const userService = require('../services/userService');

class UserController {

  async getAllUsers(req, res, next) {
    try {
      const {
        page,
        limit,
        search,
        isActive,
        includeProfile,
        includePosts
      } = req.query;

      const options = {
        page,
        limit,
        search,
        isActive,
        includeProfile: includeProfile === 'true',
        includePosts: includePosts === 'true'
      };

      const result = await userService.getAllUsers(options);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getUserById(req, res, next) {
    try {
      const { includeProfile, includePosts } = req.query;
      
      const options = {
        includeProfile: includeProfile === 'true',
        includePosts: includePosts === 'true'
      };

      const user = await userService.getUserById(req.params.id, options);
      res.json({ user });
    } catch (error) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          error: 'User not found',
          message: error.message
        });
      }
      next(error);
    }
  }

  async createUser(req, res, next) {
    try {
      const user = await userService.createUser(req.body);
      res.status(201).json({
        message: 'User created successfully',
        user
      });
    } catch (error) {
      if (error.message.includes('Email already exists')) {
        return res.status(409).json({
          error: 'Duplicate Entry',
          message: error.message
        });
      }
      next(error);
    }
  }

  async updateUser(req, res, next) {
    try {
      const user = await userService.updateUser(req.params.id, req.body);
      res.json({
        message: 'User updated successfully',
        user
      });
    } catch (error) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          error: 'User not found',
          message: error.message
        });
      }
      if (error.message.includes('Email already exists')) {
        return res.status(409).json({
          error: 'Duplicate Entry',
          message: error.message
        });
      }
      next(error);
    }
  }

  async deleteUser(req, res, next) {
    try {
      const result = await userService.deleteUser(req.params.id);
      res.json(result);
    } catch (error) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          error: 'User not found',
          message: error.message
        });
      }
      next(error);
    }
  }

  async getUserPosts(req, res, next) {
    try {
      const { status } = req.query;
      console.log('Fetching posts for user ID:', req.params.id, 'with status:', status);
      const posts = await userService.getUserPosts(req.params.id, { status });
      res.json({ posts });
    } catch (error) {
      next(error);
    }
  }

  async createUserPost(req, res, next) {
    try {
      const post = await userService.createUserPost(req.params.id, req.body);
      res.status(201).json({
        message: 'Post created successfully',
        post
      });
    } catch (error) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          error: 'User not found',
          message: error.message
        });
      }
      next(error);
    }
  }
}

module.exports = new UserController();