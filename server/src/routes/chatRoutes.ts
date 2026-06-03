import { Router } from 'express';
import { ChatController } from '../controllers/chatController';

const router = Router();

// Health Check Route
router.get('/health', ChatController.handleHealthCheck);

// Chat Route
router.post('/chat', ChatController.handleChat);

export default router;
