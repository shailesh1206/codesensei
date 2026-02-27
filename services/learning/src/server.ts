import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import connectDB from './config/db';
import courseRoutes from './routes/courseRoutes';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3003;

// Connect to Database
connectDB();

// Middleware
app.use(express.json());
app.use(helmet());
app.use(morgan('dev'));
app.use(cors());

// Routes
app.use('/courses', courseRoutes);

// Health Check
app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({ status: 'UP', service: 'Learning Service' });
});

app.listen(port, () => {
    console.log(`[server]: Learning Service is running at http://localhost:${port}`);
});
