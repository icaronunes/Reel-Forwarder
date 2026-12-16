import express from 'express';

const app = express();

app.use(express.json());

const VERIFY_TOKEN = process.env.META_VERIFY_TOKEN!;

// Verificação inicial da Meta
app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }

  return res.sendStatus(403);
});

// Recebimento das mensagens
app.post('/webhook', (req, res) => {
  console.log('Evento recebido:', JSON.stringify(req.body, null, 2));

  return res.sendStatus(200);
});

app.listen(3000, () => {
  console.log('Webhook rodando na porta 3000');
});
