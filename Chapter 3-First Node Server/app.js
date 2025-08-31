const http=require('http');

// function requestListner(req,res){
//   console.log(req);
// }
// http.createServer(requestListner);
/* we can write code as above by passing reference of function in the createServer() method (provided by the http module) or we can directly use Shortcut by making anonymous function of js in createServer() method */

const server=http.createServer((req,res)=>{
  console.log(req);
  process.exit(); // Stops event loop
})

const PORT=3001;
server.listen(PORT,()=>{
  console.log(`Server running on address http://localhost:${PORT}`);
});