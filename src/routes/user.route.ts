import { Router } from 'express'

import UserController from '../controllers/user.controller'
const userController = new UserController()

const UserRouter = Router()
UserRouter.get('/', userController.getAllUsers)
UserRouter.get('/:id', userController.getUserById)

export default UserRouter
