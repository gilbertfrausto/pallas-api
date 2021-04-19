import express from 'express';
import {checkIfAuthenticated} from '../auth-middleware.js';
import * as blockchain from './blockchain-model.js';

export const blockchainRouter = express.Router();

blockchainRouter.get('/', checkIfAuthenticated, async (req, res, next) => {
  try {
    const {account} = req.query;
    const data = await blockchain.get(account)
    res.json(data)
  } catch (err) {
    next(err)
  }
});

blockchainRouter.get('/:account', async (req, res, next) => {
  try {
    const {account} = req.params;
    const data = await blockchain.getBalance(account);
    res.json(data);
  } catch (err) {
    next(err)
  }
});

blockchainRouter.use((err, req, res, next) => {
  res.status(500).json({ message: err.message, stack: err.stack })
})
