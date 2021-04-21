import dotenv from 'dotenv';
import Web3 from 'web3';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Filename
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Contract
const kNFTv1 = JSON.parse(fs.readFileSync(__dirname + '/abis/kNFTv1.json'));
const {contractName, abi} = kNFTv1;

dotenv.config();

// File scope vars
const web3 = new Web3(process.env.ANKR);

// TOKEN ADDy
const networkId = await web3.eth.net.getId();
const networkData = kNFTv1.networks[networkId];

// INIT CONTRACT
const token =  new web3.eth.Contract(abi, networkData.address);

function web3Service() {
  function getWeb3() {
    return web3;
  }

  function getNetwork() {
    return networkData;
  }

  function getContract() {
    return contractName;
  }

  function getToken() {
    return token;
  }

  return Object.freeze({
    getWeb3, getNetwork, getContract, getToken
  });
}

export default web3Service();