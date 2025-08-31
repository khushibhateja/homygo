const runtime = () => {
  console.log('This function is for testing Runtime Errors');
  // runtime errors
  // console.log(x); 

  // let num = 98;
  // num();

  let jsonString="{name:'Khushi'}"; // Invalid JSON String(single qoutes)
  JSON.parse(jsonString);

  // const fs=require('fs');
  // fs.readFileSync('nonexistentFile.txt') // throws error(file not found)
}

module.exports = runtime;