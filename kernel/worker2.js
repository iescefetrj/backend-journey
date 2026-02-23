import { workerData } from 'node:worker_threads'
import fs from 'node:fs'
import { fullPath } from './race-condition.js'
import { exit } from 'node:process'

for (let i = 0; i < 1; i++) {
  fs.appendFileSync(
    fullPath,
    `Worker ${workerData.id} -> line ${i}\n`,
    () => {}
  )
}
exit(1)