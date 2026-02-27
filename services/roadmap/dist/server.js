"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const cors_1 = __importDefault(require("cors"));
const db_1 = __importDefault(require("./config/db"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const port = process.env.PORT || 3002;
// Connect to Database
(0, db_1.default)();
// Middleware
app.use(express_1.default.json());
app.use((0, helmet_1.default)());
app.use((0, morgan_1.default)('dev'));
app.use((0, cors_1.default)());
// Routes
const roadmapRoutes_1 = __importDefault(require("./routes/roadmapRoutes"));
// Health Check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'UP', service: 'Roadmap Service' });
});
app.use('/roadmap', roadmapRoutes_1.default);
app.listen(port, () => {
    console.log(`[server]: Roadmap Service is running at http://localhost:${port}`);
});
