import {web3Service} from '../web3.js';

const web3 = web3Service().then(res => res);

async function get(account) {
  const balance = await web3.eth.getBalance(account);
  const balanceInEth = web3.utils.fromWei(balance, "ether");
  return Promise.resolve(balanceInEth);  
}

async function getBalance(account) {
  const balance = await web3.eth.getBalance(account);
  console.log(balance)
  const balanceInEth = web3.utils.fromWei(balance, "ether");
  return Promise.resolve(balanceInEth); 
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

export {
  get,
  getBalance,
  create,
  update,
  remove,
}