const admin = require('./firebase-service');

/**
 * 
 * @param {Express.Request} req 
 * @param {Express.Response} res 
 * @param {Function} next 
 */
function getAuthToken(req, res, next) {
	const authorization = req?.headers?.authorization;
	const [bearer, token] = (authorization && authorization.length > 0)  ? authorization.split(' ') : [undefined, undefined];
	req.authToken = (bearer === 'Bearer') ? token : undefined;
	next();
}

/**
 * 
 * @param {Express.Request} req 
 * @param {Express.Response} res 
 * @param {Function} next 
 */
function checkIfAuthenticated(req, res, next) {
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

module.exports = checkIfAuthenticated;