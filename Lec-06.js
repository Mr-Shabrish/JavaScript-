// const { use, useRef } = require("react");

// function sayName()
// {
//     console.log("My name is Shabrish");
// }
// sayName(); //It execute the function
// sayName //It will give reference



// function add(num1,num2) //parametere
// {
//     return num1+num2;
// }
// let x=add(1,2); //arguments



// function name(uname="shabrish")  //default value
// {
//     console.log(uname);
    
// }
// name("Goust Shabrish");
// name();


// addOne(5) // It will Not give any error 
// function addOne(num1)
// {
//     return num1+1;
// }

// addTwo(5) //It will Error Due To Hoisting 

// const addTwo=function (num2){
//     return num2+2;
// }



// const user={
//     name:"Shabrish",
//     age:21,
//     info:function (){
//         console.log(this.name +" "+this.age);
       
//     }
// }
// console.log(this); // this will gives {} because it runs in standalone javascript engine but in chrome or other browser it will gives Window object




// function Chai()
// {
//     let name ="shabrish";
//     console.log(this.name); //It will print Undefined because this keyword only used for objects not for the functions.
// }
// Chai();


// let arrow=(num1,num2)=>{
//     console.log(num1+num2);
// }
// arrow(5,6);

//implicit return
let arrow=(num1,num2)=>num1+num2
console.log(arrow(5,6));