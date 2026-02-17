import { Router, Request, Response } from 'express';
import { upload } from '../middleware/upload';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// Endpoint to upload a single image
router.post('/image', authenticateToken, upload.single('image'), (req: Request, res: Response) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No image uploaded' });
        }

        // Construct URL for the uploaded image
        // Assuming the server serves 'public' folder at root or specific path
        const imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;

        res.json({
            message: 'Image uploaded successfully',
            url: imageUrl,
        });
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ message: 'Image upload failed' });
    }
});

export default router;
