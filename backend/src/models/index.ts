import User from './User';
import Article from './Article';

// Define associations here if needed
// Example: User.hasMany(Article, { foreignKey: 'authorId' });
// Article.belongsTo(User, { foreignKey: 'authorId' });

User.hasMany(Article, { foreignKey: 'authorId', as: 'articles' });
Article.belongsTo(User, { foreignKey: 'authorId', as: 'author' });

export {
    User,
    Article
};
