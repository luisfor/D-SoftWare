import sequelize from '../config/database';
import User from './User';
import Article from './Article';
import Category from './Category';
// Relationship: One User has many Articles
User.hasMany(Article, { foreignKey: 'authorId', as: 'articles' });
Article.belongsTo(User, { foreignKey: 'authorId', as: 'author' });

// Relationship: One Category has many Articles
Category.hasMany(Article, { foreignKey: 'categoryId', as: 'articles' });
Article.belongsTo(Category, { foreignKey: 'categoryId', as: 'categoryData' });

export {
    sequelize,
    User,
    Article,
    Category
};
