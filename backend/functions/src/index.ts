import * as functions from 'firebase-functions';

export const healthcheck = functions.https.onRequest((_, res) => {
  res.json({ status: 'ok' });
});
