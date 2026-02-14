import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import path from 'path';

// Load env vars
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

async function seedAdmin() {
    try {
        // Dynamic imports
        const { default: sequelize } = await import('../src/config/database');
        await import('../src/models'); // Ensure models are loaded
        const { default: User } = await import('../src/models/User');

        console.log('🌱 Seeding Admin User...');

        const email = 'admin@dsoftware.com';
        const password = 'AdminSecure2024!';
        const name = 'Admin User';

        // Check if exists
        const existing = await User.findOne({ where: { email } });
        if (existing) {
            console.log('⚠️ Admin user already exists.');
            return;
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create
        await User.create({
            email,
            password: hashedPassword,
            name
        });

        console.log('✅ Admin user created successfully.');
        console.log(`📧 Email: ${email}`);
        console.log(`🔑 Password: ${password}`);

        await sequelize.close();
    } catch (error) {
        console.error('❌ Error seeding admin:', error);
        process.exit(1);
    }
}

seedAdmin();
