import 'dotenv/config';
import sequelize from '../src/config/database';
import User from '../src/models/User';

async function checkUsers() {
    try {
        await sequelize.authenticate();
        console.log('Database connected.');

        const users = await User.findAll();
        console.log(`Found ${users.length} users:`);
        users.forEach(u => console.log(`- ID: ${u.id}, Name: ${u.name}, Email: ${u.email}, Role: ${u.role}, Active: ${u.isActive}`));

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await sequelize.close();
    }
}

checkUsers();
