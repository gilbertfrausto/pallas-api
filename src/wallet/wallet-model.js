import {admin} from '../firebase-service.js';

async function getCustomTokenForWallet(account) {
  const customToken = await admin.auth().createCustomToken(account);
  return Promise.resolve(customToken); 
}

export {
  getCustomTokenForWallet
};