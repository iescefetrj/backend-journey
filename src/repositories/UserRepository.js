import { readFile, writeFile } from 'fs'
import { join } from 'path'

const DB_PATH = join(process.cwd(), 'db', 'users.json')

export function readDB() {
    return new Promise((resolve) => {
        readFile(DB_PATH, 'utf-8', (err, data) => {
            if (err) {
                console.error('Error reading file', err)
                resolve([])
            } else {
                const users = JSON.parse(data || '[]')
                resolve(users)
            }   
        })
    })
}

export function writeDB(users) {
    return new Promise((resolve) => {
        writeFile(DB_PATH, JSON.stringify(users, null, 2), (err) => {
            if (err) {
                console.error('Error writing to file', err)
                resolve(false)
            } else {
                console.log('User saved successfully')
                resolve(true)
            }
        })
    })
}