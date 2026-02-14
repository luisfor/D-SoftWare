import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env BEFORE importing db
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

async function syncDatabase() {
    try {
        // Dynamic import to ensure env vars are loaded first
        const { default: sequelize } = await import('../src/config/database');

        // Import models to ensure they are registered with Sequelize before sync
        await import('../src/models');

        console.log('🔄 Sincronizando modelos con la base de datos...');
        console.log(`📡 Conectando a: ${process.env.DB_NAME} @ ${process.env.DB_HOST}`);

        // Sync all models that are attached to the sequelize instance
        // { alter: true } updates tables to match models without deleting data
        await sequelize.sync({ alter: true });

        console.log('✅ Sincronización completada exitosamente.');
        console.log('📊 Tablas actualizadas/verificadas.');

        await sequelize.close();
    } catch (error) {
        console.error('❌ Error durante la sincronización:', error);
        process.exit(1);
    }
}

syncDatabase();
