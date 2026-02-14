import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

class User extends Model {
    declare public id: number;
    declare public email: string;
    declare public password: string;
    declare public name: string;

    // Timestamps
    declare public readonly createdAt: Date;
    declare public readonly updatedAt: Date;
}

User.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true,
        },
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
}, {
    sequelize,
    tableName: 'users',
});

export default User;
