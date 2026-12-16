import express from 'express';
import { env } from './config/env.js';
import webhookRoutes from './routes/webhook.routes.js';

const app = express();

app.use(express.json());

app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'instagram-reel-forwarder',
  });
});

app.use('/webhook', webhookRoutes);

app.listen(env.port, '0.0.0.0', () => {
  console.log(`Server running on port ${env.port}`);
});
