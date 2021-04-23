import 'dotenv/config.js';
import throng from 'throng';
import { db } from '../firebase-service.js';
import { getNftCount } from '../nft/nft-model.js';
import printf from '../utility/printf.js';

const WORKERS = process.env.WEB_CONCURRENCY || 1;

export const STATUS = {
  UPDATED: 'updated',
  NO_CHANGE: 'no change'
}

const DB = {
  COLLECTION: 'nft',
  DOC: 'nft-count'
}
/**
 * Pulls the contract nft count and the db count. if the count has chagned we update it
 */
export async function updateNftCount() {
  const nftRes = await getNftCount();
  const docRef = await db.collection(DB.collection).doc(DB.DOC);
  const {count} = await (await docRef.get('count')).data();
  const currentNftCount = Number(nftRes);

  if (currentNftCount !== count) {
    await docRef.set({ count: currentNftCount })
    
    return { status: STATUS.UPDATED, from: count, to: currentNftCount };
  }
  
  return { status: STATUS.NO_CHANGE, from: count, to: currentNftCount };
}

// Setup for cron job, added this to retrigger itsef if it fails
// throng({
//   count: WORKERS,
//   worker: startWorkers,
// });

// function startWorkers() {
//   updateNftCount().then(() => {
//     printf('count is now complete')
//   })  
// }