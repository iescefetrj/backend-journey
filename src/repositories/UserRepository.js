import { pool } from '../../db/connection.js'

const TABLE = 'users'
const COLUMNS = 'name, email'

export async function getAll () {
    try {

        const users = await pool.query(`
            SELECT ${COLUMNS} FROM ${TABLE}
        `)

        return users.rows
    } catch (error) {
        console.error(error.message)
        throw error
    }
}

export async function getById (id) {
    try {

        const users = await pool.query(`
            SELECT ${COLUMNS} FROM ${TABLE}
            WHERE id = $1
        `, [id])

        return users.rows[0]
    } catch (error) {
        console.error(error.message)
        throw error
    }
}

export async function create (user) {
    try {
        const id = Date.now()

        const created = await pool.query(`
            INSERT INTO ${TABLE} (id, name, email)    
            VALUES ($1, $2, $3)
            RETURNING ${COLUMNS}
        `, [id, user.name, user.email])

        return created.rows[0]
    } catch (error) {
        console.error(error.message)
        throw error
    }
}

export async function update (user) {
    try {
        const updated = await pool.query(`
            UPDATE ${TABLE}
            SET name = $1, email = $2 
            WHERE id = $3
            RETURNING ${COLUMNS}
        `, [user.name, user.email, user.id])

        return updated.rows[0]
    } catch (error) {
        console.error(error.message)
        throw error
    }
}

export async function deleteUser (id) {
    try {
        const deleted = await pool.query(`
            DELETE FROM ${TABLE}
            WHERE id = $1
            RETURNING ${COLUMNS}
        `, [id])

        return deleted.rows[0]
    } catch (error) {
        console.error(error.message)
        throw error
    }
}