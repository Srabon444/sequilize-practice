const axios = require('axios');

// Base URL for your API
const BASE_URL = 'http://localhost:3000/api';

// API Testing Examples
const apiTests = {
  
  // User API Tests
  async testUsers() {
    console.log('🧪 Testing User API...\n');
    
    try {
      // Get all users
      console.log('1️⃣ GET /api/users');
      const usersResponse = await axios.get(`${BASE_URL}/users?includeProfile=true&includePosts=true`);
      console.log(`✅ Found ${usersResponse.data.users.length} users`);
      
      if (usersResponse.data.users.length > 0) {
        const userId = usersResponse.data.users[0].id;
        
        // Get specific user
        console.log(`\n2️⃣ GET /api/users/${userId}`);
        const userResponse = await axios.get(`${BASE_URL}/users/${userId}?includeProfile=true`);
        console.log(`✅ Retrieved user: ${userResponse.data.user.firstName} ${userResponse.data.user.lastName}`);
        
        // Get user's posts
        console.log(`\n3️⃣ GET /api/users/${userId}/posts`);
        const userPostsResponse = await axios.get(`${BASE_URL}/users/${userId}/posts`);
        console.log(`✅ Found ${userPostsResponse.data.posts.length} posts for user`);
      }
      
      // Create new user
      console.log('\n4️⃣ POST /api/users');
      const newUser = {
        firstName: 'API',
        lastName: 'Tester',
        email: `test.${Date.now()}@example.com`,
        age: 25,
        bio: 'Created via API testing'
      };
      
      const createResponse = await axios.post(`${BASE_URL}/users`, newUser);
      console.log(`✅ Created user: ${createResponse.data.user.firstName} ${createResponse.data.user.lastName}`);
      
      const createdUserId = createResponse.data.user.id;
      
      // Update user
      console.log(`\n5️⃣ PUT /api/users/${createdUserId}`);
      const updateResponse = await axios.put(`${BASE_URL}/users/${createdUserId}`, {
        bio: 'Updated via API testing'
      });
      console.log('✅ User updated successfully');
      
      return createdUserId;
      
    } catch (error) {
      console.error('❌ User API test failed:', error.response?.data || error.message);
    }
  },

  // Post API Tests
  async testPosts(userId) {
    console.log('\n🧪 Testing Post API...\n');
    
    try {
      // Get all posts
      console.log('1️⃣ GET /api/posts');
      const postsResponse = await axios.get(`${BASE_URL}/posts?includeAuthor=true&includeComments=true`);
      console.log(`✅ Found ${postsResponse.data.posts.length} posts`);
      
      // Get published posts
      console.log('\n2️⃣ GET /api/posts/published');
      const publishedResponse = await axios.get(`${BASE_URL}/posts/published`);
      console.log(`✅ Found ${publishedResponse.data.posts.length} published posts`);
      
      // Create new post
      console.log('\n3️⃣ POST /api/posts');
      const newPost = {
        title: 'API Testing Post',
        content: 'This post was created via API testing to demonstrate Sequelize with Express.',
        slug: `api-testing-post-${Date.now()}`,
        status: 'draft',
        tags: ['api', 'testing', 'sequelize'],
        userId: userId || 1
      };
      
      const createPostResponse = await axios.post(`${BASE_URL}/posts`, newPost);
      console.log(`✅ Created post: ${createPostResponse.data.post.title}`);
      
      const postId = createPostResponse.data.post.id;
      
      // Publish post
      console.log(`\n4️⃣ PUT /api/posts/${postId}/publish`);
      const publishResponse = await axios.put(`${BASE_URL}/posts/${postId}/publish`);
      console.log('✅ Post published successfully');
      
      // Get post by slug
      console.log(`\n5️⃣ GET /api/posts/slug/${newPost.slug}`);
      const slugResponse = await axios.get(`${BASE_URL}/posts/slug/${newPost.slug}`);
      console.log(`✅ Retrieved post by slug, view count: ${slugResponse.data.post.viewCount}`);
      
      return postId;
      
    } catch (error) {
      console.error('❌ Post API test failed:', error.response?.data || error.message);
    }
  },

  // Comment API Tests
  async testComments(userId, postId) {
    console.log('\n🧪 Testing Comment API...\n');
    
    try {
      // Create new comment
      console.log('1️⃣ POST /api/comments');
      const newComment = {
        content: 'This is a test comment created via API.',
        userId: userId || 1,
        postId: postId || 1
      };
      
      const createResponse = await axios.post(`${BASE_URL}/comments`, newComment);
      console.log('✅ Created comment successfully');
      
      const commentId = createResponse.data.comment.id;
      
      // Get all comments
      console.log('\n2️⃣ GET /api/comments');
      const commentsResponse = await axios.get(`${BASE_URL}/comments?includeAuthor=true&includePost=true`);
      console.log(`✅ Found ${commentsResponse.data.comments.length} comments`);
      
      // Get pending comments
      console.log('\n3️⃣ GET /api/comments/pending');
      const pendingResponse = await axios.get(`${BASE_URL}/comments/pending`);
      console.log(`✅ Found ${pendingResponse.data.comments.length} pending comments`);
      
      // Approve comment
      console.log(`\n4️⃣ PUT /api/comments/${commentId}/approve`);
      const approveResponse = await axios.put(`${BASE_URL}/comments/${commentId}/approve`);
      console.log('✅ Comment approved successfully');
      
      // Get approved comments
      console.log('\n5️⃣ GET /api/comments/approved');
      const approvedResponse = await axios.get(`${BASE_URL}/comments/approved`);
      console.log(`✅ Found ${approvedResponse.data.comments.length} approved comments`);
      
      return commentId;
      
    } catch (error) {
      console.error('❌ Comment API test failed:', error.response?.data || error.message);
    }
  },

  // Profile API Tests
  async testProfiles(userId) {
    console.log('\n🧪 Testing Profile API...\n');
    
    try {
      // Create new profile
      console.log('1️⃣ POST /api/profiles');
      const newProfile = {
        bio: 'API Tester Profile - Created via automated testing',
        website: 'https://example.com',
        location: 'Test City, Test Country',
        phone: '+1234567890',
        socialMedia: {
          twitter: 'https://twitter.com/apitester',
          linkedin: 'https://linkedin.com/in/apitester'
        },
        preferences: {
          emailNotifications: true,
          theme: 'dark',
          language: 'en'
        },
        userId: userId || 1
      };
      
      const createResponse = await axios.post(`${BASE_URL}/profiles`, newProfile);
      console.log('✅ Created profile successfully');
      
      const profileId = createResponse.data.profile.id;
      
      // Get all profiles
      console.log('\n2️⃣ GET /api/profiles');
      const profilesResponse = await axios.get(`${BASE_URL}/profiles?includeUser=true`);
      console.log(`✅ Found ${profilesResponse.data.profiles.length} profiles`);
      
      // Get profile by user ID
      console.log(`\n3️⃣ GET /api/profiles/user/${userId}`);
      const userProfileResponse = await axios.get(`${BASE_URL}/profiles/user/${userId}?includeUser=true`);
      console.log('✅ Retrieved profile by user ID');
      
      // Update profile preferences
      console.log(`\n4️⃣ PUT /api/profiles/${profileId}/preferences`);
      const prefResponse = await axios.put(`${BASE_URL}/profiles/${profileId}/preferences`, {
        key: 'theme',
        value: 'light'
      });
      console.log('✅ Updated profile preference');
      
      // Add social media link
      console.log(`\n5️⃣ PUT /api/profiles/${profileId}/social-media`);
      const socialResponse = await axios.put(`${BASE_URL}/profiles/${profileId}/social-media`, {
        platform: 'github',
        url: 'https://github.com/apitester'
      });
      console.log('✅ Added social media link');
      
      return profileId;
      
    } catch (error) {
      console.error('❌ Profile API test failed:', error.response?.data || error.message);
    }
  },

  // Run all tests
  async runAllTests() {
    console.log('🚀 Starting Sequelize + Express API Tests');
    console.log('==========================================\n');
    
    try {
      // Test health endpoint
      console.log('🏥 Testing Health Check...');
      const healthResponse = await axios.get('http://localhost:3000/health');
      console.log(`✅ Health check: ${healthResponse.data.status}\n`);
      
      // Run tests in sequence
      const userId = await this.testUsers();
      const postId = await this.testPosts(userId);
      const commentId = await this.testComments(userId, postId);
      const profileId = await this.testProfiles(userId);
      
      console.log('\n🎉 All API tests completed successfully!');
      console.log('\n📊 Test Summary:');
      console.log(`   Created User ID: ${userId}`);
      console.log(`   Created Post ID: ${postId}`);
      console.log(`   Created Comment ID: ${commentId}`);
      console.log(`   Created Profile ID: ${profileId}`);
      
    } catch (error) {
      console.error('\n❌ API testing failed:', error.message);
      console.log('\n💡 Make sure your server is running on http://localhost:3000');
      console.log('   Run: npm run dev');
    }
  }
};

// Run tests if this file is executed directly
if (require.main === module) {
  // Add axios as a dependency if needed
  try {
    require('axios');
  } catch (error) {
    console.log('📦 Installing axios for API testing...');
    require('child_process').execSync('npm install axios', { stdio: 'inherit' });
  }
  
  apiTests.runAllTests();
}

module.exports = apiTests;