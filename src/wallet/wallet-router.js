import express from 'express';
import * as wallet from './wallet-model.js';
import {db} from '../firebase-service.js';

export const walletRouter = express.Router();

walletRouter.get('/', async (req, res, next) => {
  try {
    console.log('get request')
    res.json('data');
  } catch (err) {
    next(err)
  }
});


walletRouter.post('/', async (req, res, next) => {
  try {
    const {account} = req.body;
    const token = await wallet.getCustomTokenForWallet(account);
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || undefined;
    console.log(req)
    console.log(ip)
    const docRef = db.collection('users').doc(account);

    await docRef.set({
      account,
      token,
      ip
    });

    res.json(token);
  } catch (err) {
    next(err)
  }
});

walletRouter.use((err, req, res, next) => {
  res.status(500).json({ message: err.message, stack: err.stack })
})
