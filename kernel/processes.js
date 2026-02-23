import { Worker } from 'node:worker_threads'
const child = new Worker('./worker.js')

child.on('someMessage', msg => {
    console.log('From child/slave: ', msg)
})

child.emit('someMessage', { task: 'work' })

import cluster from 'node:cluster'
import os from 'node:os'

if (cluster.isPrimary) {
  os.cpus().forEach(() => cluster.fork())
} else {
  // start server
}
