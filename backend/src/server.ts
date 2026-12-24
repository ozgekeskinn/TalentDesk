import 'dotenv/config';
import express from 'express';

const port = Number(process.env.PORT ?? 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535.');
}

const app = express();
app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' });
});

app.listen(port, '127.0.0.1', () => {
  console.log(`TalentDesk API listening on http://127.0.0.1:${port}`);
});
