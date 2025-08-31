// const http = require('http');
// // Importing Relative module by giving path
// const requestHandler=require('./user');

// const server = http.createServer(requestHandler); 

// const PORT = 3007;
// server.listen(PORT, () => {
//   console.log(`Server running on address http://localhost:${PORT}`);
// });

const http=require('http');
const server=http.createServer((req,res)=>{
  console.log(req);
});

const PORT=3020;
server.listen(PORT,()=>{
  console.log(`Server running on address https://localhost:${3019}`);
})