import csv from 'csv-parser'
import { Transform } from 'node:stream'

const slowTransform = new Transform({
  objectMode: true,
  transform(row, _, callback) {
    setTimeout(() => {
      callback(null, row)
    }, 1000)
  }
})

process.stdin
  .pipe(csv())
  .pipe(slowTransform)
  .on('data', row => {
    console.log(row)
  })
  .on('end', () => {
    console.error('CSV Stream finished')
  })
  .on('error', err => {
    console.error('Stream error: ', err)
  })


