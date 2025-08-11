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