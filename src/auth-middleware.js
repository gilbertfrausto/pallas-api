// const admin = require('./firebase-service');
import {admin} from './firebase-service.js';
import {checkUsername}  from './encrpytion-service.js';

/**
 * Grab token and add to the reqquest object
 * @param {Express.Request} req 
 * @param {Express.Response} res 
 * @param {Function} next 
 */
function getAuthToken(req, res, next) {
	const authorization = req?.headers?.authorization;
	const [bearer, token] = (authorization && authorization.length > 0)  
			? authorization.split(' ') : [undefined, undefined];
	req.authToken = (bearer === 'Bearer') ? token : undefined;
	next();
}

/**
 * Check if token is correct and then add the UID before proceeding
 * @param {Express.Request} req 
 * @param {Express.Response} res 
 * @param {Function} next 
 */
export function checkIfAuthenticated(req, res, next) {
	getAuthToken(req, res, async () => {
		try {
			const {authToken} = req;
			const userInfo = await admin.auth().verifyIdToken(authToken);
			req.authId = userInfo.uid;
			return next();
		} catch (e) {
			console.log(e)
			return res.status(401).send({error: 'You are not authorized'});
		}
	})
}

/**
 * Validate the IP address, if somehting looks sus form the last login, boot them.
 * @param {Express.Request} req 
 * @param {Express.Response} res 
 * @param {Function} next 
 */
export function validateIpAddress(req, res, next) {
	const {account} = req.body;
	const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || undefined;
	const userAndIpMatch = checkUsername(ip, account);

	if (!userAndIpMatch) {
		next();
	} else {
		res.status(401).send({ error: 'Server error!' })
	}

}

// app.post('/getRestrictedData', (req, res) => {
//   // Get the ID token passed.
//   const idToken = req.body.sus;
//   // Verify the ID token, check if revoked and decode its payload.
//   admin.auth().verifyIdToken(idToken, true).then((claims) => {
//     // Get the user's previous IP addresses, previously saved.
//     return getPreviousUserIpAddresses(claims.sub);
//   }).then(previousIpAddresses => {
//     // Get the request IP address.
//     const requestIpAddress = req.connection.remoteAddress;
//     // Check if the request IP address origin is suspicious relative to previous
//     // IP addresses. The current request timestamp and the auth_time of the ID
//     // token can provide additional signals of abuse especially if the IP address
//     // suddenly changed. If there was a sudden location change in a
//     // short period of time, then it will give stronger signals of possible abuse.
//     if (!isValidIpAddress(previousIpAddresses, requestIpAddress)) {
//       // Invalid IP address, take action quickly and revoke all user's refresh tokens.
//       revokeUserTokens(claims.uid).then(() => {
//         res.status(401).send({error: 'Unauthorized access. Please login again!'});
//       }, error => {
//         res.status(401).send({error: 'Unauthorized access. Please login again!'});
//       });
//     } else {
//       // Access is valid. Try to return data.
//       getData(claims).then(data => {
//         res.end(JSON.stringify(data);
//       }, error => {
//         res.status(500).send({ error: 'Server error!' })
//       });
//     }
//   });