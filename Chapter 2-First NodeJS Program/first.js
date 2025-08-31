console.log("hey,hows you?");

// Use require('module') to include built in or external modules or other js files
// const fs=require('fs');
// fs.writeFile('output.txt','Writing File',(err)=>{
//   if(err) console.log("Error Occurred");
//   else console.log('File Written Successfully');
// })

/*1. REQUIRE keyword
- import modules in Node.js
- modules are catched after the first require call
- .js is added automatically and is not needed at the end of module name
- Node.js searches for node modules in core,node_modules,and file paths */

// Syntax:
const moduleName=require('module');
// Load the built-in module
const http=require('http');
// Load the third party express module
const express=require('express')
// Load the custom myModule
const myModule=require('./myModule')


