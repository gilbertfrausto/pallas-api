const admin = require("firebase-admin");
const serviceAccount = require("./pallas-618cb-firebase-adminsdk-wfaf4-163d68ea53.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

module.exports = admin;