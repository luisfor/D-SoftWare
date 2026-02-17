import 'dotenv/config';
import sequelize from '../src/config/database';
import User from '../src/models/User';
import bcrypt from 'bcrypt';

async function verifyPassword() {
    try {
        await sequelize.authenticate();
        console.log('Database connected.');

        const email = 'lcanedo12@gmail.com';
        const passwordToTest = 'Diosesamor120483+';

        const user = await User.findOne({ where: { email } });
        if (!user) {
            console.log('❌ User not found.');
            return;
        }

        console.log(`User found: ${user.email}`);
        console.log(`Stored Hash: ${user.password}`);
        console.log(`Testing Password: '${passwordToTest}' (Length: ${passwordToTest.length})`);

        const isMatch = await bcrypt.compare(passwordToTest, user.password);
        console.log(`bcrypt.compare result: ${isMatch}`);

        if (isMatch) {
            console.log('✅ Password matches! Login should work.');
        } else {
            console.log('❌ Password mismatch. Resetting...');
            // Force reset again just in case
            const newHash = await bcrypt.hash(passwordToTest, 10);
            user.password = newHash;
            await user.save();
            console.log('✅ Password reset forcefully. Try verifying again.');
        }

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await sequelize.close();
    }
}

verifyPassword();
