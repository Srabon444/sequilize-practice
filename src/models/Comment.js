module.exports = (sequelize, DataTypes) => {
  const Comment = sequelize.define('Comment', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [1, 1000]
      }
    },
    isApproved: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    postId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'posts',
        key: 'id'
      }
    }
  }, {
    timestamps: true,
    tableName: 'comments',
    indexes: [
      {
        fields: ['userId']
      },
      {
        fields: ['postId']
      },
      {
        fields: ['isApproved']
      }
    ],
    scopes: {
      approved: {
        where: {
          isApproved: true
        }
      },
      pending: {
        where: {
          isApproved: false
        }
      }
    }
  });

  // Associations
  Comment.associate = function(models) {
    // Comment belongs to User
    Comment.belongsTo(models.User, {
      foreignKey: 'userId',
      as: 'author'
    });

    // Comment belongs to Post
    Comment.belongsTo(models.Post, {
      foreignKey: 'postId',
      as: 'post'
    });
  };

  return Comment;
};