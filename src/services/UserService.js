import { readDB, writeDB } from "../repositories/UserRepository.js";


export async function getAllUsers() {
    try {
        const users = await readDB()
        return users
    } catch (error) {
        console.error(error.message)
    }
}

export async function createUser(user) {
    try {

        const users = await getAllUsers()
        users.push({
            id: Date.now(),
            ...user
        })

        const created = await writeDB(users)
        return created
    } catch (error) {
        console.error(error)
    }
}

export async function updateUser(user, phone) {
    try {
        const users = await getAllUsers()
        const index = users.findIndex((u) => {

            return u.phone === phone
        })
        console.log(index)
        
        if (index === -1){
            throw new Error('not found')
        }

        users[index] = {
            ...users[index],   
            ...user,
            updatedAt: Date.now(),
        }
        
        await writeDB(users)
        return user

    } catch (error) {
        console.error(error)
    }
}

export async function deleteUser(phone) {
    try {
        const users = await getAllUsers()
        const index = users.findIndex((u) => {
            return u.phone === phone
        })
        if (index === -1){
            throw new Error('not found')
        }

        const deleted = users.splice(index, 1)[0]
        await writeDB(users)
        return deleted
    } catch (error) {
        console.error(error)
    }
}