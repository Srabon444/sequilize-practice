const profileService = require('../services/profileService');

class ProfileController {

  async getAllProfiles(req, res, next) {
    try {
      const {
        page,
        limit,
        location,
        includeUser
      } = req.query;

      const options = {
        page,
        limit,
        location,
        includeUser: includeUser === 'true'
      };

      const result = await profileService.getAllProfiles(options);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getProfileById(req, res, next) {
    try {
      const { includeUser } = req.query;
      
      const options = {
        includeUser: includeUser === 'true'
      };

      const profile = await profileService.getProfileById(req.params.id, options);
      res.json({ profile });
    } catch (error) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          error: 'Profile not found',
          message: error.message
        });
      }
      next(error);
    }
  }

  async getProfileByUserId(req, res, next) {
    try {
      const { includeUser } = req.query;
      
      const options = {
        includeUser: includeUser === 'true'
      };

      const profile = await profileService.getProfileByUserId(req.params.userId, options);
      res.json({ profile });
    } catch (error) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          error: 'Profile not found',
          message: error.message
        });
      }
      next(error);
    }
  }

  async createProfile(req, res, next) {
    try {
      const profile = await profileService.createProfile(req.body);
      res.status(201).json({
        message: 'Profile created successfully',
        profile
      });
    } catch (error) {
      if (error.message.includes('does not exist')) {
        return res.status(400).json({
          error: 'Invalid user',
          message: error.message
        });
      }
      if (error.message.includes('already exists')) {
        return res.status(409).json({
          error: 'Profile already exists',
          message: error.message
        });
      }
      next(error);
    }
  }

  async updateProfile(req, res, next) {
    try {
      const profile = await profileService.updateProfile(req.params.id, req.body);
      res.json({
        message: 'Profile updated successfully',
        profile
      });
    } catch (error) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          error: 'Profile not found',
          message: error.message
        });
      }
      next(error);
    }
  }

  async updateProfilePreference(req, res, next) {
    try {
      const { key, value } = req.body;
      const profile = await profileService.updateProfilePreference(req.params.id, key, value);
      res.json({
        message: 'Preference updated successfully',
        profile
      });
    } catch (error) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          error: 'Profile not found',
          message: error.message
        });
      }
      if (error.message.includes('required')) {
        return res.status(400).json({
          error: 'Missing key',
          message: error.message
        });
      }
      next(error);
    }
  }

  async addSocialMediaLink(req, res, next) {
    try {
      const { platform, url } = req.body;
      const profile = await profileService.addSocialMediaLink(req.params.id, platform, url);
      res.json({
        message: 'Social media link added successfully',
        profile
      });
    } catch (error) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          error: 'Profile not found',
          message: error.message
        });
      }
      if (error.message.includes('required')) {
        return res.status(400).json({
          error: 'Missing data',
          message: error.message
        });
      }
      next(error);
    }
  }

  async deleteProfile(req, res, next) {
    try {
      const result = await profileService.deleteProfile(req.params.id);
      res.json(result);
    } catch (error) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          error: 'Profile not found',
          message: error.message
        });
      }
      next(error);
    }
  }
}

module.exports = new ProfileController();