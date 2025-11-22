module.exports = (sequelize, DataTypes) => {
  const Post = sequelize.define('Post', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [5, 200]
      }
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [10, 10000]
      }
    },
    slug: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isLowercase: true,
        is: /^[a-z0-9-]+$/
      }
    },
    status: {
      type: DataTypes.ENUM('draft', 'published', 'archived'),
      defaultValue: 'draft'
    },
    publishedAt: {
      type: DataTypes.DATE,
      allowNull: true
    },
    viewCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0
      }
    },
    tags: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: []
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    }
  }, {
    timestamps: true,
    tableName: 'posts',
    indexes: [
      {
        unique: true,
        fields: ['slug']
      },
      {
        fields: ['userId']
      },
      {
        fields: ['status']
      },
      {
        fields: ['publishedAt']
      }
    ],
    scopes: {
      published: {
        where: {
          status: 'published'
        }
      },
      draft: {
        where: {
          status: 'draft'
        }
      },
      byUser: (userId) => ({
        where: {
          userId: userId
        }
      })
    }
  });

  // Hooks
  Post.beforeCreate((post, options) => {
    if (post.status === 'published' && !post.publishedAt) {
      post.publishedAt = new Date();
    }
  });

  Post.beforeUpdate((post, options) => {
    if (post.status === 'published' && !post.publishedAt) {
      post.publishedAt = new Date();
    }
  });

  // Associations
  Post.associate = function(models) {
    // Post belongs to User
    Post.belongsTo(models.User, {
      foreignKey: 'userId',
      as: 'author'
    });

    // Post has many Comments
    Post.hasMany(models.Comment, {
      foreignKey: 'postId',
      as: 'comments'
    });
  };

  return Post;
};