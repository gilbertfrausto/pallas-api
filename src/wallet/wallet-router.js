import express from 'express';
import * as wallet from './wallet-model.js';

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
    res.json(token);
  } catch (err) {
    next(err)
  }
});

walletRouter.use((err, req, res, next) => {
  res.status(500).json({ message: err.message, stack: err.stack })
})
