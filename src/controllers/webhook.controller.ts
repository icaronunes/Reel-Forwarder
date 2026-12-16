import type { Request, Response } from 'express';
import { env } from '../config/env.js';

export function verifyWebhook(req: Request, res: Response): void {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (
    mode === 'subscribe' &&
    token === env.metaVerifyToken &&
    typeof challenge === 'string'
  ) {
    console.log('Webhook verificado pela Meta!');
    res.status(200).send(challenge);
    return;
  }

  res.sendStatus(403);
}

export function receiveWebhook(req: Request, res: Response): void {
  console.log(
    'Evento recebido:',
    JSON.stringify(req.body, null, 2),
  );

  res.sendStatus(200);
}
