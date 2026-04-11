import * as repo from "../repositories/UserRepository.js";

export async function getAllUsers() {
    try {
        const users = await repo.getAll()
        return users
    } catch (error) {
        console.error(error.message)
        throw error
    }
}

export async function createUser(user) {
    try {
        const created = await repo.create(user)
        return created
    } catch (error) {
        console.error(error)
        throw error
    }
}

export async function updateUser(user) {
    try {
        
        const updated = await repo.update(user)
        return updated

    } catch (error) {
        console.error(error)
        throw error
    }
}

export async function deleteUser(id) {
    try {
        const deleted = await repo.deleteUser(id)
        return deleted
    } catch (error) {
        console.error(error)
        throw error
    }
}