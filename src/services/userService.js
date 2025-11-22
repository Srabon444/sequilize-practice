const { Op } = require('sequelize');
const db = require('../models');
const { User, Post, Profile } = db;

class UserService {
  
  async getAllUsers(options = {}) {
    const {
      page = 1,
      limit = 10,
      search,
      isActive,
      includeProfile = false,
      includePosts = false
    } = options;

    const offset = (page - 1) * limit;
    const where = {};
    const include = [];

    // Search filter
    if (search) {
      where[Op.or] = [
        { firstName: { [Op.iLike]: `%${search}%` } },
        { lastName: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } }
      ];
    }

    // Active status filter
    if (isActive !== undefined) {
      where.isActive = isActive === 'true' || isActive === true;
    }

    // Include profile if requested
    if (includeProfile) {
      include.push({ model: Profile, as: 'profile' });
    }

    // Include posts if requested
    if (includePosts) {
      include.push({ model: Post, as: 'posts' });
    }

    const { count, rows: users } = await User.findAndCountAll({
      where,
      include,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    });

    return {
      users,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: count,
        pages: Math.ceil(count / limit)
      }
    };
  }

  async getUserById(id, options = {}) {
    const { includeProfile = false, includePosts = false } = options;
    const include = [];

    if (includeProfile) {
      include.push({ model: Profile, as: 'profile' });
    }

    if (includePosts) {
      include.push({ 
        model: Post, 
        as: 'posts',
        include: [{ model: db.Comment, as: 'comments' }]
      });
    }

    const user = await User.findByPk(id, { include });
    
    if (!user) {
      throw new Error(`User with ID ${id} not found`);
    }

    return user;
  }

  async createUser(userData) {
    const { firstName, lastName, email, age, bio, profilePicture } = userData;

    // Check if email already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      throw new Error('Email already exists');
    }

    return await User.create({
      firstName,
      lastName,
      email,
      age,
      bio,
      profilePicture
    });
  }

  async updateUser(id, updateData) {
    const user = await User.findByPk(id);
    
    if (!user) {
      throw new Error(`User with ID ${id} not found`);
    }

    // If email is being updated, check for uniqueness
    if (updateData.email && updateData.email !== user.email) {
      const existingUser = await User.findOne({ where: { email: updateData.email } });
      if (existingUser) {
        throw new Error('Email already exists');
      }
    }

    return await user.update(updateData);
  }

  async deleteUser(id) {
    const user = await User.findByPk(id);
    
    if (!user) {
      throw new Error(`User with ID ${id} not found`);
    }

    await user.destroy();
    return { message: 'User deleted successfully' };
  }

  async getUserByEmail(email) {
    return await User.findOne({ where: { email } });
  }

  getFullName(user) {
    return `${user.firstName} ${user.lastName}`;
  }

  formatUserResponse(user) {
    const userData = user.toJSON();
    // Add computed fields
    userData.fullName = this.getFullName(user);
    return userData;
  }

  async getUserPosts(userId, options = {}) {
    const { status } = options;
    const where = { userId };

    if (status) {
      where.status = status;
    }
    console.log('Where.....................', where);

    return await Post.findAll({
      where,
      include: [
        { model: User, as: 'author', attributes: ['id', 'firstName', 'lastName'] },
        { model: db.Comment, as: 'comments' }
      ],
      order: [['createdAt', 'DESC']]
    });
  }

  async createUserPost(userId, postData) {
    const user = await User.findByPk(userId);
    
    if (!user) {
      throw new Error(`User with ID ${userId} not found`);
    }

    return await Post.create({
      ...postData,
      userId
    });
  }
}

module.exports = new UserService();