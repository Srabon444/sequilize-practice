const { testConnection, sequelize } = require('./src/config/connection');
const db = require('./src/models');

async function initializeDatabase() {
  console.log('🚀 Initializing Sequelize database...\n');

  try {
    // Test the database connection
    console.log('1️⃣ Testing database connection...');
    const isConnected = await testConnection();
    
    if (!isConnected) {
      console.log('❌ Database connection failed. Please check your configuration.');
      process.exit(1);
    }

    // Sync all models
    console.log('\n2️⃣ Syncing database models...');
    
    // Force: false means it won't drop existing tables
    // Set to true only if you want to reset all tables (WARNING: This will delete all data!)
    await sequelize.sync({ force: false, alter: true });
    
    console.log('✅ All models have been synchronized successfully.');

    // Show all created tables
    console.log('\n3️⃣ Checking created tables...');
    const [results] = await sequelize.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_type = 'BASE TABLE'
      ORDER BY table_name;
    `);

    console.log('📋 Created tables:');
    results.forEach(table => {
      console.log(`   - ${table.table_name}`);
    });

    console.log('\n🎉 Database initialization completed successfully!');
    console.log('\n💡 You can now start practicing with Sequelize!');
    
    // Example of basic operations
    console.log('\n📝 Here are some example operations you can try:');
    console.log('   - Create a user: const user = await User.create({...})');
    console.log('   - Find users: const users = await User.findAll()');
    console.log('   - Create associations: await user.createPost({...})');
    console.log('   - Use scopes: await Post.scope("published").findAll()');

  } catch (error) {
    console.error('❌ Error during database initialization:', error.message);
    console.error('Full error:', error);
    process.exit(1);
  } finally {
    // Close the database connection
    await sequelize.close();
    console.log('\n🔌 Database connection closed.');
  }
}

// Run the initialization if this file is executed directly
if (require.main === module) {
  initializeDatabase();
}

module.exports = { initializeDatabase };