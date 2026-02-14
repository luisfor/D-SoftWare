import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import path from 'path';

// Load env vars before importing database config
dotenv.config({ path: path.resolve(__dirname, '../.env') });

async function seed() {
    // Dynamic imports to ensure env vars are loaded first
    const { default: sequelize } = await import('../src/config/database');
    const { default: User } = await import('../src/models/User');

    try {
        await sequelize.authenticate();
        console.log('Database connected.');
        await sequelize.sync();

        const email = 'admin@dsoftware.com';
        const rawPassword = 'password123';
        const hashedPassword = await bcrypt.hash(rawPassword, 10);

        const [user, created] = await User.findOrCreate({
            where: { email },
            defaults: {
                email,
                name: 'Admin User',
                password: hashedPassword,
            },
        });

        if (created) {
            console.log('User created:', user.email);
        } else {
            console.log('User already exists:', user.email);
            // update password
            user.password = hashedPassword;
            await user.save();
            console.log('Password updated.');
        }

    } catch (error) {
        console.error('Error seeding user:', error);
    } finally {
        await sequelize.close();
    }
}

seed();
