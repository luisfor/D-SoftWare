import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

class Article extends Model {
    public id!: number;
    public title!: string;
    public slug!: string;
    public content!: string;
    public excerpt!: string;
    public featuredImage!: string; // Renamed from coverImage
    public category!: string; // Legacy/Display
    public categoryId!: number; // FK
    public videoUrl!: string;
    public status!: 'published' | 'draft' | 'archived'; // Renamed from isActive (boolean) -> status ('published' | 'draft' | 'archived')
    public publishedAt!: Date | null;
    public authorId!: number;

    // Timestamps
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

Article.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    slug: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    content: {
        type: DataTypes.TEXT('long'), // WordPress style for longer content
        allowNull: false,
    },
    excerpt: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    featuredImage: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    category: { // Legacy field, kept for backward compatibility if needed
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'General',
    },
    categoryId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: 'categories',
            key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
    },
    videoUrl: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    status: {
        type: DataTypes.ENUM('published', 'draft', 'archived'),
        defaultValue: 'draft',
        allowNull: false,
    },
    publishedAt: {
        type: DataTypes.DATE,
        allowNull: true,
    },
    authorId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    }
}, {
    sequelize,
    tableName: 'articles',
    hooks: {
        beforeValidate: (article: Article) => {
            if (article.title && !article.slug) {
                // Generate slug from title
                article.slug = article.title
                    .toLowerCase()
                    .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // Remove accents
                    .replace(/[^a-z0-9]+/g, '-') // Replace non-alphanumeric with hyphens
                    .replace(/(^-|-$)+/g, '') // Remove leading/trailing hyphens
                    + '-' + Date.now(); // Ensure uniqueness
            }
        }
    }
});

export default Article;
