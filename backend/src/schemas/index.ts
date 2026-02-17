import { z } from 'zod';

export const loginSchema = z.object({
    body: z.object({
        email: z.string().email('Invalid email address'),
        password: z.string().min(6, 'Password must be at least 6 characters'),
    }),
});

export const createArticleSchema = z.object({
    body: z.object({
        title: z.string().min(3, 'Title is required (min 3 chars)'),
        content: z.string().min(10, 'Content is required (min 10 chars)'),
        excerpt: z.string().optional(),
        category: z.string().optional(), // Optional because DB has default
        categoryId: z.number().optional(), // FK
        featuredImage: z.string().url('Invalid URL for featured image').optional().or(z.literal('')),
        videoUrl: z.string().url('Invalid Video URL').optional().or(z.literal('')),
        status: z.enum(['published', 'draft', 'archived']).optional(),
        publishedAt: z.string().datetime().optional().nullable(), // Allow ISO string from frontend
    }),
});

export const updateArticleSchema = z.object({
    params: z.object({
        id: z.string().regex(/^\d+$/, 'ID must be a number'),
    }),
    body: z.object({
        title: z.string().min(3).optional(),
        content: z.string().min(10).optional(),
        excerpt: z.string().optional(),
        category: z.string().optional(),
        categoryId: z.number().optional(),
        featuredImage: z.string().url().optional().or(z.literal('')),
        videoUrl: z.string().url().optional().or(z.literal('')),
        status: z.enum(['published', 'draft', 'archived']).optional(),
        publishedAt: z.string().datetime().optional().nullable(),
    }),
});

export const articleIdSchema = z.object({
    params: z.object({
        id: z.string().regex(/^\d+$/, 'ID must be a number'),
    }),
});
