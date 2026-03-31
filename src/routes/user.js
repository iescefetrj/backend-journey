import Router from 'express'
import { createUser, deleteUser, getAllUsers, updateUser } from '../controllers/UserController.js'

export const router = Router()

router.get('/users', getAllUsers)

router.post('/users', createUser)

router.put('/users/:phone', updateUser)

router.delete('/users/:phone', deleteUser)