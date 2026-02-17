import 'dotenv/config'; // Load env vars FIRST
import sequelize from '../src/config/database';
import '../src/models/index'; // Import models to initialize them

const syncDatabase = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Database connected.');

        // Syc database - FORCE: TRUE cleans the DB to avoid migration errors with MariaDB/Sequelize
        await sequelize.sync({ force: true });
        console.log('✅ Database synchronized (Tables dropped and recreated).');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error syncing database:', error);
        process.exit(1);
    }
};

syncDatabase();
