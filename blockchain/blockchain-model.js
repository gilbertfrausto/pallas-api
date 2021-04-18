const web3 = require('../web3');

async function get(account) {
  const balance = await web3.eth.getBalance(account);
  const balanceInEth = web3.utils.fromWei(balance, "ether");
  return Promise.resolve(balanceInEth);  
}

function getById() {
  return Promise.resolve('getById wired')
}

function create() {
  return Promise.resolve('create wired')
}

function update() {
  return Promise.resolve('update wired')
}

function remove() {
  return Promise.resolve('delete wired')
}

module.exports = {
  get,
  getById,
  create,
  update,
  remove,
}