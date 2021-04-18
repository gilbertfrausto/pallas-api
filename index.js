const express = require('express');
const PORT = process.env.PORT || 5000;
const server = express();
const bodyParser = require('body-parser');
const blockchainRouter = require('./blockchain/blockchian-router');
const Cors = require('Cors');

server.use(bodyParser.urlencoded({ extended: false }));
server.use(bodyParser.json());

server.use(Cors());
server.use(express.json());

server.use('/api/blockchain', blockchainRouter);

server.use('*', (req,res) => {
  res.status(404).json({
    message: 'not found'
  })
});

server.listen(PORT, () => {
  console.log(`===api running on port ${PORT}===`);
});


module.exports = server;