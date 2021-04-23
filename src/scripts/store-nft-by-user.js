import 'dotenv/config.js';
import throng from 'throng';
import { db } from '../firebase-service.js';
import { fetchAllOwersOf } from '../nft/nft-generator.js';
import { DB } from '../nft/nft-model.js';
import { STATUS, updateNftCount } from '../scripts/update-nft-count.js';
import printf from '../utility/printf.js';

const GENESIS = process.env.GENESIS || false;

async function storeNftByUser(genesis = GENESIS) {
  const {status, from, to} = await updateNftCount();

  if (status === STATUS.UPDATED || genesis) {
    const owners = await fetchAllOwersOf((genesis) ? 1 : from, to);
    printf('working', owners)
    const docRef = await db.collection(DB.COLLECTION).doc(DB.DOC);
    await docRef.set({ ...owners }, { merge: true });
  }
  
}

// Setup for cron job, added this to retrigger itsef if it fails
// throng({
//   count: WORKERS,
//   worker: startWorkers,
// });

// function startWorkers() {
  // storeNftByUser().then(() => {
  //   printf('Stored all nfts');
  // })  
// }