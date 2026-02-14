import 'dotenv/config'; // Load env vars before other imports
import express from 'express';
import cors from 'cors';
import path from 'path';
import authRoutes from './routes/authRoutes';
import articleRoutes from './routes/articleRoutes';

// Load environment variables (Moved to top via import 'dotenv/config')
// dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.json({
        message: 'D-Software Backend API',
        status: 'running',
        timestamp: new Date().toISOString()
    });
});

app.use('/api/auth', authRoutes);
app.use('/api/articles', articleRoutes);

// Start Server
app.listen(port, () => {
    console.log(`🚀 Backend Server running at http://localhost:${port}/`);
});
