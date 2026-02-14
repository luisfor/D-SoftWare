import { Request, Response } from 'express';
import Article from '../models/Article';

// Helper to generate slug from title
const generateSlug = (title: string) => {
    return title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
};

export const getAllArticles = async (req: Request, res: Response) => {
    try {
        const { isActive } = req.query;
        const whereClause = isActive ? { isActive: isActive === 'true' } : {};

        const articles = await Article.findAll({
            where: whereClause,
            order: [['createdAt', 'DESC']]
        });
        res.json(articles);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching articles', error });
    }
};

export const getArticle = async (req: Request, res: Response) => {
    try {
        const { slug } = req.params;
        const article = await Article.findOne({ where: { slug } });
        if (!article) {
            return res.status(404).json({ message: 'Article not found' });
        }
        res.json(article);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching article', error });
    }
};

export const createArticle = async (req: Request, res: Response) => {
    try {
        const { title, content, excerpt, coverImage, isActive } = req.body;
        // Assume user is attached to req from auth middleware
        const authorId = (req as any).user.id;

        if (!title || !content) {
            return res.status(400).json({ message: 'Title and content are required' });
        }

        const slug = generateSlug(title) + '-' + Date.now(); // Ensure uniqueness

        const newArticle = await Article.create({
            title,
            slug,
            content,
            excerpt,
            coverImage,
            isActive: isActive || false,
            authorId
        });

        res.status(201).json(newArticle);
    } catch (error) {
        res.status(500).json({ message: 'Error creating article', error });
    }
};

export const updateArticle = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const articleId = parseInt(id as string);
        if (isNaN(articleId)) {
            return res.status(400).json({ message: 'Invalid article ID' });
        }
        const { title, content, excerpt, coverImage, isActive } = req.body;

        const article = await Article.findByPk(articleId);
        if (!article) {
            return res.status(404).json({ message: 'Article not found' });
        }

        // Only update fields provided
        if (title) {
            article.title = title;
            // Optionally update slug, but usually better to keep stable SEO
        }
        if (content) article.content = content;
        if (excerpt) article.excerpt = excerpt;
        if (coverImage) article.coverImage = coverImage;
        if (typeof isActive !== 'undefined') article.isActive = isActive;

        await article.save();
        res.json(article);
    } catch (error) {
        res.status(500).json({ message: 'Error updating article', error });
    }
};

export const deleteArticle = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const articleId = parseInt(id as string);
        if (isNaN(articleId)) {
            return res.status(400).json({ message: 'Invalid article ID' });
        }

        const article = await Article.findByPk(articleId);

        if (!article) {
            return res.status(404).json({ message: 'Article not found' });
        }

        await article.destroy();
        res.json({ message: 'Article deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting article', error });
    }
};
