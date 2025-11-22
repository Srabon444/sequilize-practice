const { Op } = require('sequelize');
const db = require('../models');
const { Profile, User } = db;

class ProfileService {

  async getAllProfiles(options = {}) {
    const {
      page = 1,
      limit = 10,
      location,
      includeUser = false
    } = options;

    const offset = (page - 1) * limit;
    const where = {};
    const include = [];

    // Location filter
    if (location) {
      where.location = {
        [Op.iLike]: `%${location}%`
      };
    }

    // Include user if requested
    if (includeUser) {
      include.push({
        model: User,
        as: 'user',
        attributes: ['id', 'firstName', 'lastName', 'email']
      });
    }

    const { count, rows: profiles } = await Profile.findAndCountAll({
      where,
      include,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    });

    return {
      profiles,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: count,
        pages: Math.ceil(count / limit)
      }
    };
  }

  async getProfileById(id, options = {}) {
    const { includeUser = false } = options;
    const include = [];

    if (includeUser) {
      include.push({
        model: User,
        as: 'user',
        attributes: ['id', 'firstName', 'lastName', 'email', 'isActive']
      });
    }

    const profile = await Profile.findByPk(id, { include });

    if (!profile) {
      throw new Error(`Profile with ID ${id} not found`);
    }

    return profile;
  }

  async getProfileByUserId(userId, options = {}) {
    const { includeUser = false } = options;
    const include = [];

    if (includeUser) {
      include.push({
        model: User,
        as: 'user',
        attributes: ['id', 'firstName', 'lastName', 'email', 'isActive']
      });
    }

    const profile = await Profile.findOne({
      where: { userId },
      include
    });

    if (!profile) {
      throw new Error(`Profile for user ID ${userId} not found`);
    }

    return profile;
  }

  async createProfile(profileData) {
    const {
      bio,
      website,
      location,
      birthDate,
      phone,
      socialMedia,
      preferences,
      userId
    } = profileData;

    // Check if user exists
    const user = await User.findByPk(userId);
    if (!user) {
      throw new Error(`User with ID ${userId} does not exist`);
    }

    // Check if profile already exists for this user
    const existingProfile = await Profile.findOne({ where: { userId } });
    if (existingProfile) {
      throw new Error(`Profile for user ID ${userId} already exists`);
    }

    return await Profile.create({
      bio,
      website,
      location,
      birthDate,
      phone,
      socialMedia: socialMedia || {},
      preferences: preferences || {},
      userId
    });
  }

  async updateProfile(id, updateData) {
    const profile = await Profile.findByPk(id);

    if (!profile) {
      throw new Error(`Profile with ID ${id} not found`);
    }

    return await profile.update(updateData);
  }

  async updateProfilePreference(id, key, value) {
    const profile = await Profile.findByPk(id);

    if (!profile) {
      throw new Error(`Profile with ID ${id} not found`);
    }

    if (!key) {
      throw new Error('Preference key is required');
    }

    // Business logic for updating preferences
    profile.preferences = {
      ...profile.preferences,
      [key]: value
    };
    
    return await profile.save();
  }

  async addSocialMediaLink(id, platform, url) {
    const profile = await Profile.findByPk(id);

    if (!profile) {
      throw new Error(`Profile with ID ${id} not found`);
    }

    if (!platform || !url) {
      throw new Error('Both platform and url are required');
    }

    // Business logic for adding social media
    profile.socialMedia = {
      ...profile.socialMedia,
      [platform]: url
    };
    
    return await profile.save();
  }

  async deleteProfile(id) {
    const profile = await Profile.findByPk(id);

    if (!profile) {
      throw new Error(`Profile with ID ${id} not found`);
    }

    await profile.destroy();
    return { message: 'Profile deleted successfully' };
  }
}

module.exports = new ProfileService();