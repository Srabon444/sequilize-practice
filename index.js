const { testConnection } = require('./src/config/connection');
const db = require('./src/models');
const { User, Post, Comment, Profile } = db;

async function main() {
  try {
    console.log('🎯 Sequelize Practice Environment');
    console.log('=================================\n');

    // Test connection
    await testConnection();

    console.log('\n📚 Available Models:');
    console.log('   - User (with Profile)');
    console.log('   - Post');
    console.log('   - Comment');
    console.log('   - Profile');

    console.log('\n🛠️  Available Scripts:');
    console.log('   npm run db:init    - Initialize database tables');
    console.log('   npm run db:seed    - Seed with sample data');
    console.log('   npm run db:reset   - Reset all tables (⚠️  destroys data)');
    console.log('   npm run practice   - Run example queries');

    console.log('\n💡 Quick Start:');
    console.log('   1. Run: npm run db:init');
    console.log('   2. Run: npm run db:seed');
    console.log('   3. Run: npm run practice');

    console.log('\n🚀 Start practicing Sequelize!');

  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await db.sequelize.close();
  }
}

if (require.main === module) {
  main();
}

module.exports = { main };