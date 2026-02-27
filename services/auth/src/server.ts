import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import pool from './config/database';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use(helmet());
app.use(morgan('dev'));
app.use(cors());

// Health Check
app.get('/health', async (req: Request, res: Response) => {
    try {
        await pool.query('SELECT 1');
        res.status(200).json({ status: 'UP', database: 'CONNECTED' });
    } catch (error) {
        res.status(500).json({ status: 'DOWN', database: 'DISCONNECTED', error: (error as Error).message });
    }
});

// Routes
import authRoutes from './routes/authRoutes';
app.use('/auth', authRoutes);

app.listen(port, () => {
    console.log(`[server]: Auth Service is running at http://localhost:${port}`);
});
