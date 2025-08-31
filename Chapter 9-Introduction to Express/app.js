// EXTERNAL MODULE
const express=require('express');

// LOCAL MODULE
const requestHandler=require('./user');

const app=express();

app.get("/",(req,res,next)=>{
  console.log('Came in first middleware',req.url,req.method );
  //  res.send("<h1>Welcome to HARYANA</h1>"); // Send before next() means we have end immediately and only this log will be printed
  next();
});

app.use("/submit-details",(req,res,next)=>{
  console.log('Came in second middleware',req.url,req.method );
  res.send("<h1>Welcome to PUNJAB</h1>");
});

app.use("/",(req,res,next)=>{
  console.log('Came in another middleware',req.url,req.method );
  res.send("<h1>Welcome to HARYANA from another middleware</h1>");
});


const PORT=3030;
app.listen(PORT,()=>{
  console.log(`Server running on address http://localhost:${PORT}`);
});