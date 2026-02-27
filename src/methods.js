import http from 'http'

let users = [
    {
        name: 'joao',
        email: 'a@gmail.com',
        phone: '123456'
    },
    {
        name: 'marco',
        email: 'a@gmail.com',
        phone: '123456'
    },
    {
        name: 'gabriel',
        email: 'a@gmail.com',
        phone: '123456'
    }
]

const server = http.createServer(async function (request, response) {
    
    response.statusCode = 200
    response.setHeader('Content-Type', 'application/json')

    console.log(request.method)
    console.log(request.url)
    
    const url = request.url
    const method = request.method

    if (url.includes('/users')) {

        if (method === 'GET') {
            response.end(JSON.stringify(users))

        } else if (method === 'POST') {
            
            const user = await getBody(request)
            users.push(JSON.parse(user))
            response.statusCode = 201

        } else if (method === 'PUT') {

            const body = await getBody(request)
            const userBody = JSON.parse(body)
            
            const phone = url.split('/')[2]
            const index = users.findIndex(user => user.phone === phone)

            users[index] = {
                phone,
                name: userBody.name,
                email: userBody.email
            }

            const userUpdated = users[index]

            response.end(JSON.stringify(userUpdated))

        } else if (method === 'DELETE') {
            
            const phone = url.split('/')[2]
            const index = users.findIndex(user => user.phone === phone)

            if (index === -1){
                response.statusCode = 404
                response.end(JSON.stringify({ error: 'User Not Found' }))

            } else {
                users = users.filter(user => user.phone !== phone)
                response.end(JSON.stringify(users))
            }
        }
    }

    response.end()
})

async function getBody (request) {

    let body = ''

    return new Promise(function (resolve) {

        request.on('data', function (d) {
            body += d
        })

        request.on('end', () => {
            resolve(body)
        })
    })
}

server.on('data', (req) => {
    console.log(req.body)
})

server.listen(3000)