//const promise=new Promise(function (){});
//setInterval(function(){},time);



const promise1=new Promise(function(resolve,reject){
    setTimeout(function(){
        console.log("Hello");
        resolve();
    },1000);
})
promise1.then(function(){
    console.log("Shabrish");
})




new Promise(function (resolve,reject){
    setTimeout(function (){
        console.log("Hello");
        resolve("shabrish");
    },1000);
}).then(function(name){
    console.log(name);
})



//Promise chaining
const promise4=new Promise(function(resolve,reject){
    setTimeout(function(){
        let login =true;
          if(!login){
            console.log("Login");
            resolve({name:"shabrish",age:21});
          }
          else {
            reject("Error Is Found Please check you Password");
          }
    },1000);
});
promise4
.then(function(user){
    console.log("First .Then()");
    console.log(user.name);
    return user.age;
})
.then(function (age){
    console.log("Secand .Then()");
    console.log(age);
})
.catch(function(err){
    console.log(err);
})
.finally(function(){
    console.log("Promise Is Resolved or Rejected");
    
})