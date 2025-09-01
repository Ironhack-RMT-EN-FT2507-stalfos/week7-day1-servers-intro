// legacy http servers, replaced by frameworks like express.
let http = require('http');

const myServer = http.createServer((req, res) => {

  console.log("A client is trying to contact the server")
  console.log("client trying to access", req.url)

  if (req.url === "/") {
    // this is what is sent to the client as a response
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.write('Hello World!');
    res.end();
  } else if (req.url === "/potato") {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.write('Here you have a potato!');
    res.end();
  } else {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.write("Sorry, I don't know what you need :(");
    res.end();
  }


})


myServer.listen(8080);


