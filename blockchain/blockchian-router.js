const express = require('express');
const Blockchain = require('./blockchain-model');
const router = express.Router();
const checkIfAuthenticated = require('../auth-middleware');

function checkId(req, res, next) {
  next()
}

function checkPayload(req, res, next) {
  next()
}

router.get('/', checkIfAuthenticated, async (req, res, next) => {
  try {
    const {account} = req.query;
    const data = await Blockchain.get(account)
    res.json(data)
  } catch (err) {
    next(err)
  }
})

router.get('/:id', checkId, async (req, res, next) => {
  try {
    const data = await Blockchain.getById()
    res.json(data)
  } catch (err) {
    next(err)
  }
})

router.post('/', checkIfAuthenticated, checkPayload, async (req, res, next) => {
  try {
    const data = await Blockchain.create();
    res.json(data);
  } catch (err) {
    next(err)
  }
})

router.put('/:id', checkPayload, checkId, async (req, res,next ) => {
  try {
    const data = await Blockchain.update()
    res.json(data)
  } catch (err) {
    next(err)
  }
})

router.delete('/:id', checkId, async (req, res, next) => {
  try {
    const data = await Blockchain.remove()
    res.json(data)
  } catch (err) {
    next(err)
  }
})

router.use((err, req, res, next) => {
  res.status(500).json({ message: err.message, stack: err.stack })
})

module.exports = router;