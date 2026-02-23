/* Process handling */
console.log(process.argv[1])

/* Node events */

process.stdin.on('data', chunk => {
    process.stdout.write(chunk.toString().toUpperCase())
})

import express from 'express'

const server = express()

server.listen(3000)
server.addListener('serverStarted', () => {
    console.log({ user: { id: 1, email: 'a@gmail.com' } })
})


server.emit('serverStarted')

/* Graefully shutdown*/
process.on('SIGINT', () => {
  console.log('Gracefully shutting down...')
  process.exit(0)
})


setInterval(() => {
    console.log(process.memoryUsage())
}, 2000);