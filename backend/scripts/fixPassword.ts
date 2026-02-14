import 'dotenv/config';
import bcrypt from 'bcrypt';
import User from '../src/models/User';
import sequelize from '../src/config/database';

async function fixPassword() {
    try {
        await sequelize.authenticate();
        console.log('Database connected.');

        const email = 'admin@dsoftware.com';
        const newPassword = 'password123'; // Setting a known secure password

        const user = await User.findOne({ where: { email } });

        if (!user) {
            console.log('User not found. Creating...');
            const hashedPassword = await bcrypt.hash(newPassword, 10);
            await User.create({
                email,
                name: 'Admin User',
                password: hashedPassword
            });
            console.log(`User created with password: ${newPassword}`);
        } else {
            console.log(`User found. Current stored password: ${user.password}`);

            // Force update
            const hashedPassword = await bcrypt.hash(newPassword, 10);
            user.password = hashedPassword;
            await user.save();

            console.log(`Password updated to hashed version of: ${newPassword}`);
        }

    } catch (error) {
        console.error('Error fixing password:', error);
    } finally {
        await sequelize.close();
    }
}

fixPassword();
