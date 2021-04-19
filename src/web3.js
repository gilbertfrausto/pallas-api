import dotenv from 'dotenv';
import Web3 from 'web3';

dotenv.config();

const web3 = new Web3(process.env.ANKR);

export default web3;