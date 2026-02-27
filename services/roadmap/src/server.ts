import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import connectDB from './config/db';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3002;

// Connect to Database
connectDB();

// Middleware
app.use(express.json());
app.use(helmet());
app.use(morgan('dev'));
app.use(cors());

// Routes
import roadmapRoutes from './routes/roadmapRoutes';

// Health Check
app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({ status: 'UP', service: 'Roadmap Service' });
});

app.use('/roadmap', roadmapRoutes);

app.listen(port, () => {
    console.log(`[server]: Roadmap Service is running at http://localhost:${port}`);
});
