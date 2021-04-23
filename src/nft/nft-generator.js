import sleep from "../utility/sleep.js";
import web3Service from '../web3.js';
import axios from 'axios';
import printf from "../utility/printf.js";

/**
 * 
 * @param {number} start 
 * @param {number} end 
 * @param {string} uri 
 * @returns {AsyncGenerator<any[], void, unknown>}
 */
async function* yeildNftJson(start, end, uri = 'tokenURI') {
  for (let i = start; i <= end; i++) {
    // await sleep(5);
    const url = await web3Service.getToken().methods[uri](i).call();
    const nft = await axios.get(url);
    yield nft.data;
  }
}

/**
 * 
 * @param {number} start 
 * @param {number} end 
 * @param {string} uri 
 * @returns {AsyncGenerator<any[], void, unknown>}
 */
async function* yeildNftData(start, end, uri = 'ownerOf') {
  for (let i = start; i <= end; i++) {
    await sleep(50);
    const account = await web3Service.getToken().methods[uri](i).call();
    yield [i, account];
  }
}

/**
 * This can easily be modded to accept a count as a starting point. This will be helpful for pagination
 * @param {number} start 
 * @param {number} max 
 * @param {Function} uri 
 * @returns {Promise<{[x: string]: string[]}>}
 */
 export async function fetchAllOwersOf(from = 0, to = 0, uri) {
  const nftsAccounts = {};
  const generator = yeildNftData(from, to, uri);
  
  for await (let idAndAccount of generator) {
    const [id, account] = idAndAccount;
    if (!nftsAccounts[account]) {
      nftsAccounts[account] = [];
    }
    nftsAccounts[account].push(id);
  }
  
  return nftsAccounts;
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
    nfts.push(track);
  }
  
  return nfts;
}

