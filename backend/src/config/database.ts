import { Sequelize } from 'sequelize';

const dbName = process.env.DB_NAME;
const dbUser = process.env.DB_USER;
const dbPassword = process.env.DB_PASSWORD;
const dbHost = process.env.DB_HOST;
const dbPort = process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 3306;

if (!dbName || !dbUser || !dbPassword || !dbHost) {
    throw new Error('❌ Database configuration error: Missing environment variables. Check .env.local');
}

// Singleton pattern for Next.js to avoid multiple connections in development
const globalForDb = global as unknown as { sequelize: Sequelize };

const sequelize = globalForDb.sequelize || new Sequelize(dbName, dbUser, dbPassword, {
    host: dbHost,
    port: dbPort,
    dialect: 'mariadb',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    },
    dialectOptions: {
        // Essential for some MariaDB cloud providers (like Azure/AWS) to ensure SSL if needed
        // ssl: {
        //     require: true,
        //     rejectUnauthorized: false 
        // },
        allowPublicKeyRetrieval: true
    }
});

if (process.env.NODE_ENV !== 'production') globalForDb.sequelize = sequelize;

export default sequelize;
