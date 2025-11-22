const db = require('./src/models');
const { User, Post, Comment, Profile } = db;

async function seedDatabase() {
  try {
    console.log('🌱 Seeding database with sample data...\n');

    // Create sample users
    const users = await User.bulkCreate([
      {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        age: 30,
        bio: 'A passionate developer who loves coding and coffee.'
      },
      {
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@example.com',
        age: 28,
        bio: 'Designer and frontend enthusiast.'
      },
      {
        firstName: 'Bob',
        lastName: 'Wilson',
        email: 'bob.wilson@example.com',
        age: 35,
        bio: 'Full-stack developer and tech blogger.'
      }
    ], { returning: true });

    console.log('✅ Created users:', users.length);

    // Create profiles for users
    const profiles = await Profile.bulkCreate([
      {
        userId: users[0].id,
        bio: 'Experienced software engineer with expertise in Node.js and React.',
        website: 'https://johndoe.dev',
        location: 'New York, NY',
        socialMedia: {
          twitter: 'https://twitter.com/johndoe',
          linkedin: 'https://linkedin.com/in/johndoe'
        }
      },
      {
        userId: users[1].id,
        bio: 'UI/UX Designer passionate about creating beautiful user experiences.',
        website: 'https://janesmith.design',
        location: 'San Francisco, CA',
        socialMedia: {
          dribbble: 'https://dribbble.com/janesmith',
          behance: 'https://behance.net/janesmith'
        }
      }
    ], { returning: true });

    console.log('✅ Created profiles:', profiles.length);

    // Create sample posts
    const posts = await Post.bulkCreate([
      {
        title: 'Getting Started with Node.js',
        content: 'Node.js is a powerful JavaScript runtime that allows you to build server-side applications...',
        slug: 'getting-started-with-nodejs',
        status: 'published',
        tags: ['nodejs', 'javascript', 'backend'],
        userId: users[0].id,
        publishedAt: new Date()
      },
      {
        title: 'Modern CSS Techniques',
        content: 'CSS has evolved significantly over the years. In this post, we\'ll explore modern techniques...',
        slug: 'modern-css-techniques',
        status: 'published',
        tags: ['css', 'frontend', 'design'],
        userId: users[1].id,
        publishedAt: new Date()
      },
      {
        title: 'Database Design Best Practices',
        content: 'When designing databases, there are several principles and best practices to follow...',
        slug: 'database-design-best-practices',
        status: 'draft',
        tags: ['database', 'design', 'sql'],
        userId: users[2].id
      }
    ], { returning: true });

    console.log('✅ Created posts:', posts.length);

    // Create sample comments
    const comments = await Comment.bulkCreate([
      {
        content: 'Great article! Very helpful for beginners.',
        isApproved: true,
        userId: users[1].id,
        postId: posts[0].id
      },
      {
        content: 'Thanks for sharing these techniques. The flexbox examples are particularly useful.',
        isApproved: true,
        userId: users[2].id,
        postId: posts[1].id
      },
      {
        content: 'Looking forward to more content like this!',
        isApproved: false,
        userId: users[0].id,
        postId: posts[1].id
      }
    ], { returning: true });

    console.log('✅ Created comments:', comments.length);

    console.log('\n🎉 Database seeded successfully!');

    // Show some example queries
    console.log('\n📊 Sample data verification:');
    
    const userCount = await User.count();
    const postCount = await Post.count();
    const publishedPostCount = await Post.count({ where: { status: 'published' } });
    const approvedCommentCount = await Comment.count({ where: { isApproved: true } });

    console.log(`   - Total users: ${userCount}`);
    console.log(`   - Total posts: ${postCount}`);
    console.log(`   - Published posts: ${publishedPostCount}`);
    console.log(`   - Approved comments: ${approvedCommentCount}`);

  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    throw error;
  }
}

// Run the seeding if this file is executed directly
if (require.main === module) {
  seedDatabase()
    .then(() => {
      console.log('\n✨ Seeding completed!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Failed to seed database:', error);
      process.exit(1);
    });
}

module.exports = { seedDatabase };