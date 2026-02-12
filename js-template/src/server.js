const csv = require('csv-parser')
const { Transform } = require('stream')

const slowTransform = new Transform({
  objectMode: true,
  transform(row, _, callback) {
    setTimeout(() => {
      if (row.genre.includes('Science')) {

        callback(null, row)
      } else {
        callback(null)
      }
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
