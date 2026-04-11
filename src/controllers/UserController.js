import { 
    createUser as create,
    getAllUsers as getAll,
    updateUser as update,
    deleteUser as deleteU
} from '../services/UserService.js'

export async function createUser (req, res) {
    try {

        const user = req.body

        const created = await create(user)
        res.status(201).send({
            created
        })
    } catch (error) {
        res.status(500).send({
            message: error.message
        })
    }
}

export async function getAllUsers (req, res) {
    try {
        const users = await getAll()
        res.status(200).json({
            users
        })
    } catch (error) {
        res.status(500).send({
            message: error.message
        })
    }
}

export async function updateUser (req, res) {
    try {

        const { id } = req.params
        const user = req.body

        const updated = await update({
            ...user,
            id
        })
        res.status(200).send({
            user: updated
        })
    } catch (error) {
        res.status(500).send({
            message: error.message
        })
    }
}

export async function deleteUser (req, res) {
    try {
        const { id } = req.params

        const deleted = await deleteU(id)
        res.status(200).send({
            user: deleted
        })
    } catch (error) {
        res.status(500).send({
            message: error.message
        })
    }
}