module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [2, 50]
      }
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [2, 50]
      }
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true
      }
    },
    age: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: {
        min: 0,
        max: 120
      }
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    bio: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    profilePicture: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isUrl: true
      }
    }
  }, {
    // Model options
    timestamps: true, // Adds createdAt and updatedAt
    tableName: 'users',
    indexes: [
      {
        unique: true,
        fields: ['email']
      }
    ],
    // Instance methods
    defaultScope: {
      attributes: { exclude: ['createdAt', 'updatedAt'] }
    },
    scopes: {
      withTimestamps: {
        attributes: { include: ['createdAt', 'updatedAt'] }
      },
      active: {
        where: {
          isActive: true
        }
      }
    }
  });

  // Associations
  User.associate = function(models) {
    // User has many Posts
    User.hasMany(models.Post, {
      foreignKey: 'userId',
      as: 'posts'
    });

    // User has many Comments
    User.hasMany(models.Comment, {
      foreignKey: 'userId',
      as: 'comments'
    });

    // User has one Profile
    User.hasOne(models.Profile, {
      foreignKey: 'userId',
      as: 'profile'
    });
  };

  return User;
};