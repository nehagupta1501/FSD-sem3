const http = require('http');

const PORT =3000;
const server=http.createServer((req,res) => {
    console.log(`Request recieved: ${req.method} ${req.url}`)
    res.statusCode=200;
    res.setHeader('content-type','text/plain');
    res.setHeader('X-Powered-by','node.js');

    res.end('hello world');


    });

    server.listen(PORT,() =>{
        console.log(`Server running at http://localhost:${PORT}`)
    })
    