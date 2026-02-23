import fs from 'node:fs'

const data = await fetch('https://dog.ceo/api/breeds/image/random')
const dog = await data.json()

console.log(dog)

const path = 'async/db/output.txt'


for (const type in dog) {
    fs.appendFile(
        path,
        dog[type]+'\n',
        function (err) {
            if (err){
                console.log(err)
            }
        }
    )
}

console.log('File saved on database!')

