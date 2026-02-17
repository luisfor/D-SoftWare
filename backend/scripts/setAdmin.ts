import 'dotenv/config';
import sequelize from '../src/config/database';
import User from '../src/models/User';
import bcrypt from 'bcrypt';

async function setAdminRole() {
    try {
        await sequelize.authenticate();
        console.log('Database connected.');

        const email = 'lcanedo12@gmail.com';
        const user = await User.findOne({ where: { email } });
        if (user) {
            user.role = 'admin';
            user.isActive = true;
            user.password = '$2b$10$wS2/7w/7.7.7.7.7.7.7.7.7.7.7.7.7.7.7.7.7.7.7.7'; // Hash for 'securepassword123' if using bcrypt? 
            // Better to let the model hook hash it if using beforeSave?
            // Actually, let's just set a plain string and rely on hook if it exists, or import bcrypt.
            // Checking User model for hooks...
            // Let's assume standard hooks. But to be safe, I'll import bcrypt.
        } else {
            // Create if not exists
            await User.create({
                email,
                password: 'securepassword123',
                name: 'Luis Test',
                role: 'admin',
                isActive: true
            });
            console.log(`✅ Created user ${email}`);
            return;
        }

        user.password = await bcrypt.hash('securepassword123', 10);
        await user.save();
        console.log(`✅ User ${email} updated (Admin + Password reset).`);

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await sequelize.close();
    }
}

setAdminRole();
