/* //server.js */

// ********************** NodeJS ******************

import { createServer } from 'node:http';

const PORT = 3000

const server = createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json'});
    res.end('Hello World!');
});

// Start a simple http server on loal host port 3000
server.listen(PORT, () => console.log(`server running on port: ${PORT}`))
