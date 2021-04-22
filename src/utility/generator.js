import sleep from "./sleep.js";
import web3Service from '../web3.js';
import axios from 'axios';

// Async generator
async function* yeildNftJson(start, end, uri) {
  for (let i = start; i <= end; i++) {
    await sleep(50);
    const url = await web3Service.getToken().methods.tokenURI(i).call();
    const nft = await axios.get(url);
    yield nft.data;
  }
}

/**
 * This can easily be modded to accept a count as a starting point. This will be helpful for pagination
 * @param {number} start 
 * @param {number} max 
 * @param {Function} uri 
 * @returns 
 */
export async function fetchNfts(from = 0, to, uri) {
  const nfts = [];
  const generator = yeildNftJson(from, to, uri);
  
  for await (let track of generator) {
    console.log('gf')
    nfts.push(track);
  }
  
  return nfts;
}

