const server = require("http")
server.createServer((request,response)=>{
    response.write("<h1>this is my first server</h1>")
    response.end("")



}).listen(4000,()=>{
    console.log('Server is started')
})