import http from 'http';
console.log('Hello World');

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html');
  res.end('<h1>Hello World</h1> ');


})

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}...`);
})