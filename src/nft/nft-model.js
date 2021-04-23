import {admin, db} from '../firebase-service.js';
import web3Service from '../web3.js';
import axios from 'axios';
import {fetchNfts} from './nft-generator.js';

export const DB = {
  COLLECTION: 'nft-owners-of',
  DOC: 'accounts'
}

/**
 * Get url for requrest nft id
 * @param {number} count 
 * @returns {Promise<AxiosResponse<string>>}
 */
async function fetchNftByUrl(id) {
  const url = await web3Service.getToken().methods.tokenURI(id).call();
  const nft = await axios.get(url);
  return nft;
}

/**
 * Get current NFT count
 * @returns {Promise<number>}
 */
async function getNftCount() {
  const max_count = web3Service.getToken().methods.tokenCount().call();
  return Promise.resolve(max_count); 
}

/**
 * Get nfts by account
 * @returns {Prmoise<any>}
 */
 async function getAllNftsByAccount(account) {
  const docRef = await db.collection(DB.COLLECTION).doc(DB.DOC);
  const listOfIds = await (await docRef.get(account)).data();
  return Promise.resolve(listOfIds); 
}


/**
 * Get all nfts
 * @returns {Prmoise<any>}
 */
async function getAllNfts() {
  const nftrCount = await getNftCount();
  const tracks = await fetchNfts(1, nftrCount);
  return Promise.resolve(tracks); 
}

/**
 * Get nft by ID
 * @param {string} id 
 * @returns {Promise<JSON>}
 */
async function getNftById(id) {
  const nft = await fetchNftByUrl(Number(id));
  const all = await getAllNfts();
  console.log(all)
 return Promise.resolve(nft.data); 
}

export {
  getAllNfts,
  getNftById,
  getNftCount,
  getAllNftsByAccount
};


// export default {
//   async GET_NFTS({commit, getters}) {
//     tracer('GET_NFTS', async () => {
//       const nftrCount = getters.getNftCount;
//       const tokenURI = getters.getTokenUri;

//       try {
//         const tracks = await fetchNfts(1, nftrCount, tokenURI);
//         commit('setNfts', tracks);
//       } catch(e) {
//         console.error(e);
//       }
//     });
//   },
//   async CACHE_NFT_COUNT({getters, commit}) {
//     const count =  await getters.getMethods.tokenCount().call();
//     commit('setNftCount', Number(count));
//   }
// }
