

const csv = require('csv-parser')


const names = [ 'joao', 'marco']

// Loop tradicional
for (let i = 0; i < 2; i ++) {
    console.log(names[i])
}
let index = 0
while (index < 2) {
    console.log(names[1])
    index++
}
// Iterable

function sayHello(name){
    console.log('Hello ', name)
}

names.map(
    sayHello
)

