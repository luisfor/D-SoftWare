import User from '../models/User';

export class UserRepository {
    async findByEmail(email: string): Promise<User | null> {
        return await User.findOne({ where: { email } });
    }
}
