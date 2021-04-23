import express from 'express';
import * as nft from './nft-model.js';
import {db} from '../firebase-service.js';

export const nftRouter = express.Router();

nftRouter.get('/', async (req, res, next) => {
  try {
    const {id} = req.params;
    const nftById = await nft.getAllNfts(id);
    res.json(nftById);
  } catch (err) {
    next(err)
  }
});

nftRouter.get('/count', async (req, res, next) => {
  try {
    const count = await nft.getNftCount();
    res.json(count);
  } catch (err) {
    next(err)
  }
});

nftRouter.get('/:id', async (req, res, next) => {
  try {
    const {id} = req.params;
    const nftById = await nft.getNftById(id);
    res.json(nftById);
  } catch (err) {
    next(err)
  }
});

nftRouter.get('/ids/:account', async (req, res, next) => {
  try {
    const {account} = req.params;
    const listOfNftIds = await nft.getAllNftsByAccount(account);
    res.json(listOfNftIds);
  } catch (err) {
    next(err)
  }
});


nftRouter.post('/', async (req, res, next) => {
  try {
    res.json('nft postfcdvxsa   ');
  } catch (err) {
    next(err)
  }
});

nftRouter.use((err, req, res, next) => {
  res.status(500).json({ message: err.message, stack: err.stack })
})
