const mysql=require('mysql2');

const pool=mysql.createPool({
  host:'localhost',
  user:'root',
  password:'Khushiii.11',
  database:'airbnb',
});

module.exports=pool.promise();