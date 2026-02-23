process.on('someMessage', msg =>{
    process.send('From master/parent: '+ msg)
})