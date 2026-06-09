import express, { Express } from 'express'

import UserRouter from './user.route'

const serverRoute: Express = express()
serverRoute.use('/users', UserRouter)

export default serverRoute
