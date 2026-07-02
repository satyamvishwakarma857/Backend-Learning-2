import http from 'http';
import handler from './handler.js';   

const server = http.createServer(handler);

server.listen(3000, ()=>{
  console.log("server is running");
})