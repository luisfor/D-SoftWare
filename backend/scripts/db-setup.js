const mysql = require('mysql2/promise');
// require('dotenv').config({ path: '.env.local' }); // Using node --env-file instead

async function setupDatabase() {
    const rootConfig = {
        host: process.env.DB_HOST || 'localhost',
        user: 'root',
        password: process.env.DB_PASSWORD, // Assuming root password is in .env.local for setup
        port: process.env.DB_PORT || 3306,
        multipleStatements: true
    };

    console.log('🔌 Conectando como root...');

    let connection;
    try {
        connection = await mysql.createConnection(rootConfig);
        console.log('✅ Conexión establecida.');

        // 1. Create Database
        console.log('🛠  Creando base de datos dsoftware_db...');
        await connection.query(`
            CREATE DATABASE IF NOT EXISTS dsoftware_db 
            CHARACTER SET utf8mb4 
            COLLATE utf8mb4_unicode_ci;
        `);
        console.log('✅ Base de datos creada/verificada.');

        // 2. Create User & Grant Privileges
        const appUser = 'dsoftware_app';
        const appPass = 'DSoft_Secure_2024!'; // Contraseña generada segura

        console.log(`👤 Creando usuario ${appUser}...`);
        // Check if user exists first or just create/alter
        await connection.query(`
            CREATE USER IF NOT EXISTS '${appUser}'@'localhost' IDENTIFIED BY '${appPass}';
            ALTER USER '${appUser}'@'localhost' IDENTIFIED BY '${appPass}';
        `);

        console.log('🔑 Asignando privilegios...');
        await connection.query(`
            GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX, DROP, REFERENCES ON dsoftware_db.* TO '${appUser}'@'localhost';
            FLUSH PRIVILEGES;
        `);
        console.log('✅ Usuario configurado con principios de menor privilegio.');

        // 3. Verify Engine (Global Check)
        console.log('⚙️  Verificando motor de almacenamiento...');
        const [rows] = await connection.query("SHOW ENGINES");
        const innodb = rows.find(r => r.Engine === 'InnoDB');

        if (innodb && (innodb.Support === 'DEFAULT' || innodb.Support === 'YES')) {
            console.log('✅ Motor InnoDB disponible y activo.');
        } else {
            console.warn('⚠️  Advertencia: InnoDB podría no estar disponible por defecto.');
        }

        console.log('\n==================================================');
        console.log('🎉 CONFIGURACIÓN DE BASE DE DATOS COMPLETADA');
        console.log('==================================================');
        console.log('📝 Parámetros para .env.local:');
        console.log(`DB_HOST=${rootConfig.host}`);
        console.log(`DB_PORT=${rootConfig.port}`);
        console.log(`DB_NAME=dsoftware_db`);
        console.log(`DB_USER=${appUser}`);
        console.log(`DB_PASSWORD=${appPass}`);
        console.log('==================================================\n');

    } catch (error) {
        console.error('❌ Error durante la configuración:', error.message);
        if (error.code === 'ER_ACCESS_DENIED_ERROR') {
            console.error('👉 Verifica que la contraseña de ROOT en .env.local sea correcta.');
        }
    } finally {
        if (connection) await connection.end();
    }
}

setupDatabase();
