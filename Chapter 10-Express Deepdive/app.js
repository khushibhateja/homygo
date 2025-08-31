// External Module
const express=require('express');
const bodyParser=require('body-parser');

const app=express();

app.use((req,res,next)=>{
  console.log("First Dummy Middleware",req.url,req.method);
  next();
})

app.use((req,res,next)=>{
  console.log("First Dummy Middleware",req.url,req.method);
  next();
})

// app.use((req,res,next)=>{
//   console.log("Third Middleware");
//   res.send("<h1>Kaise ho?</h1>");
// })

app.get("/",(req,res,next)=>{
  console.log("Handling / for GET",req.url,req.method);
  res.send(`<h1>Bonjour</h1>`);
  next();
})

app.get("/contact-us",(req,res,next)=>{
  console.log("Handling /contact-us for GET",req.url,req.method);
  res.send(
    `<h1>Please give your details here</h1>
    <form action="/contact-us" method="POST">
      <input type="text" name="name" placeholder="Please Enter Your Name"/>
      <input type="e-mail" name="e-mail" placeholder="Please Enter Your Email" />
      <input type="Submit"/>
    </form> 
    `);
});

app.post("/contact-us",(req,res,next)=>{
  console.log("First Handling",req.url,req.method,req.body);
  next();
})

app.use(bodyParser.urlencoded());

app.post("/contact-us",(req,res,next)=>{
  console.log("Handling /contact-us for POST",req.url,req.method,req.body);
  res.send("<h1>We will contact you shortly</h1>")
})

const PORT=1111;
app.listen(PORT,()=>{
  console.log(`Server running on address http://localhost:${PORT}`);
})