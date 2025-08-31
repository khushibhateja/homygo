const logical = () => {
  console.log('This function is for testing Logical Errors');

  // let num=5;
  // if (num=10){      // Assignment instead of comparison 
  //   console.log(num);  
  // } else {
  //   console.log("num is not 10");
  // }

  // let arr=[1,2,3,4,5];
  // for(let i=0;i<=arr.length;i++){  // Prints undefined at the end of array as starts from 0 and still = to arr.length (it must be < than arr.length)
  //   console.log(arr[i]); 
  // }

  // let num="12";
  // console.log(num+6); // Concatenate the string and prints 126

}

module.exports = logical;