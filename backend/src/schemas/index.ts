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
        coverImage: z.string().url('Invalid URL for cover image').optional().or(z.literal('')),
        isActive: z.boolean().optional(),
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
        coverImage: z.string().url().optional().or(z.literal('')),
        isActive: z.boolean().optional(),
    }),
});

export const articleIdSchema = z.object({
    params: z.object({
        id: z.string().regex(/^\d+$/, 'ID must be a number'),
    }),
});
