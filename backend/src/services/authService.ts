import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { UserRepository } from '../repositories/userRepository';
import { LoginInput } from '../schemas/authSchemas';

export class AuthService {
    private userRepository: UserRepository;

    constructor() {
        this.userRepository = new UserRepository();
    }

    async login(data: LoginInput) {
        console.log('AuthService: login started for', data.email);
        const { email, password } = data;

        // 1. Find user
        console.log('AuthService: finding user...');
        const user = await this.userRepository.findByEmail(email);
        if (!user) {
            console.log('AuthService: User not found');
            throw new Error('Usuario no registrado');
        }
        console.log('AuthService: User found, ID:', user.id);

        // 2. Check password
        console.log('AuthService: comparing password...');
        const isMatch = await bcrypt.compare(password, user.password);
        console.log('AuthService: password match result:', isMatch);

        if (!isMatch) {
            console.log('AuthService: Password mismatch');
            throw new Error('Credenciales inválidas');
        }

        // 3. Generate Token
        console.log('AuthService: generating token...');
        const secret = process.env.JWT_SECRET || 'super_secret_key_change_me';
        const token = jwt.sign(
            { id: user.id, email: user.email, name: user.name, role: user.role },
            secret,
            { expiresIn: '7d' } // Extended to 7 days for persistence
        );
        console.log('AuthService: token generated');

        return { token, user: { id: user.id, name: user.name, email: user.email } };
    }
}
