import {admin} from '../firebase-service.js';
import web3Service from '../web3.js';
import axios from 'axios';
import {fetchNfts} from '../utility/generator.js';

async function fetchNftByUrl(count) {
  const url = await web3Service.getToken().methods.tokenURI(count).call();
  const nft = await axios.get(url);
  return nft;
}

async function getAllNfts() {
  const nftrCount = await getNftCount();
  const tracks = await fetchNfts(1, nftrCount);
  return Promise.resolve(tracks); 
}

async function getNftCount() {
  const max_count = web3Service.getToken().methods.tokenCount().call();
  return Promise.resolve(max_count); 
}

async function getNftById(id) {
  const nft = await fetchNftByUrl(Number(id));
  const all = await getAllNfts();
  console.log(all)
 return Promise.resolve(nft.data); 
}

export {
  getAllNfts,
  getNftById,
  getNftCount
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
