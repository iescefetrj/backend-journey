import http from 'http'

const server = http.createServer((req, res) => {
    console.log(req.method)
    console.log(req.url)

    res.statusCode = 200
    res.setHeader('Content-Type', 'asdsbhasdhuasd/json')
    res.end(JSON.stringify({ message: 'ok' }))
})

server.listen(3003)