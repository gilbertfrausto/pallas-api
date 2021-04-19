// function checkId(req, res, next) {
//   next()
// }

// function checkPayload(req, res, next) {
//   next()
// }

// blockchainRouter.post('/', checkIfAuthenticated, checkPayload, async (req, res, next) => {
//   try {
//     const data = await blockchain.create();
//     res.json(data);
//   } catch (err) {
//     next(err)
//   }
// })

// blockchainRouter.put('/:id', checkIfAuthenticated, async (req, res,next ) => {
//   try {
//     const data = await blockchain.update()
//     res.json(data)
//   } catch (err) {
//     next(err)
//   }
// })

// blockchainRouter.delete('/:id', checkId, async (req, res, next) => {
//   try {
//     const data = await blockchain.remove()
//     res.json(data)
//   } catch (err) {
//     next(err)
//   }
// })