import express from 'express';
import bodyParser from 'body-parser';
import Cors from 'cors';
import {blockchainRouter} from './src/blockchain/blockchian-router.js';
import {walletRouter} from './src/wallet/wallet-router.js';
import {nftRouter} from './src/nft/nft-router.js';

const PORT = process.env.PORT || 5000;
const server = express();

server.use(bodyParser.urlencoded({ extended: false }));
server.use(bodyParser.json());

server.use(Cors());
server.use(express.json());

server.use('/api/blockchain', blockchainRouter);
server.use('/api/wallet', walletRouter);
server.use('/api/nft', nftRouter);

server.use('*', (req,res) => {
  res.status(404).json({
    message: 'not found'
  })
});

server.listen(PORT, () => {
  console.log(`===api running on port ${PORT}===`);
});

export default server;