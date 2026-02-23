import { Worker } from 'node:worker_threads'
import fs from 'node:fs'
import path from 'node:path'
import { exit } from 'node:process'

export const fullPath = path.join('db', 'output.txt')

fs.writeFileSync(fullPath, '') // reset file

for (let i = 0; i < 5; i++) {
  new Worker('./worker2.js', {
    workerData: { id: i }
  })
}

