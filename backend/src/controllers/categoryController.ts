import { Request, Response } from 'express';
import Category from '../models/Category';

// Get all categories
export const getAllCategories = async (req: Request, res: Response) => {
    try {
        const categories = await Category.findAll();
        res.json(categories);
    } catch (error) {
        console.error('Error fetching categories:', error);
        res.status(500).json({ message: 'Error fetching categories' });
    }
};

// Create a new category
export const createCategory = async (req: Request, res: Response) => {
    try {
        const { name, slug, description } = req.body;
        // Basic validation
        if (!name || !slug) {
            return res.status(400).json({ message: 'Name and slug are required' });
        }

        const category = await Category.create({ name, slug, description });
        res.status(201).json(category);
    } catch (error) {
        console.error('Error creating category:', error);
        res.status(500).json({ message: 'Error creating category' });
    }
};
