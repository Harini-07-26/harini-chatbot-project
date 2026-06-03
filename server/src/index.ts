import express from 'express';
import cors from 'cors';
import { config } from './config/env';
import { logger } from './utils/logger';
import apiRouter from './routes/chatRoutes';

const app = express();

// Middlewares
app.use(cors({
  origin: '*', // For development purposes, allow all origins
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type']
}));
app.use(express.json());

// Request logging middleware
app.use((req, _res, next) => {
  logger.info(`${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api', apiRouter);

// Start Server
app.listen(config.port, () => {
  logger.info(`Server is running in ${config.nodeEnv} mode on http://localhost:${config.port}`);
});
