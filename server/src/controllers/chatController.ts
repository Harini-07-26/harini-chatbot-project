import { Request, Response } from 'express';
import { ChatService } from '../services/chatService';
import { logger } from '../utils/logger';
import { ChatRequest } from '../types/chat';

export class ChatController {
  /**
   * Handle POST /api/chat
   */
  public static async handleChat(req: Request, res: Response): Promise<void> {
    try {
      const { message, history } = req.body as ChatRequest;

      // Basic Validation
      if (!message || typeof message !== 'string' || message.trim() === '') {
        logger.warn('Received invalid chat request: empty or missing message');
        res.status(400).json({ error: 'Message is a required non-empty string field' });
        return;
      }

      logger.info(`Processing chat request. Message length: ${message.length}`);

      // Call ChatService
      const reply = await ChatService.generateResponse(message, history);

      logger.info(`Chat request processed successfully. Reply ID: ${reply.id}`);
      res.status(200).json({ message: reply });
    } catch (error: any) {
      logger.error('Error in ChatController.handleChat:', error);
      res.status(500).json({ error: 'Internal server error occurred while processing your request' });
    }
  }

  /**
   * Handle GET /api/health
   */
  public static handleHealthCheck(_req: Request, res: Response): void {
    try {
      logger.info('Health check endpoint called');
      res.status(200).json({
        status: 'UP',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
      });
    } catch (error: any) {
      logger.error('Error in ChatController.handleHealthCheck:', error);
      res.status(500).json({ error: 'Server health check failed' });
    }
  }
}
