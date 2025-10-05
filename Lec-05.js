const jsuser={
    name: "Shabrish",
    "L Name":"Goust",
    age:21
}
console.log(jsuser.name);
console.log(jsuser["age"]);
console.log(jsuser["L Name"]); //Here We Cant use jsuser.L name

console.log(Object.keys(jsuser));
console.log(Object.values(jsuser));
console.log(Object.entries(jsuser));
console.log(jsuser.hasOwnProperty("name"));



//Object.freeze(jsuser); // AFter This Jsuser will not modified 


jsuser.class="Btech"; //adding another key and value

jsuser.greeting=function (){
    console.log("Hello");
    
}
console.log(jsuser.greeting());








const x=new Object();// singleton object
const y={}; //it is not singleton object



const regularuser={
    name :"Goust Shabrish",
    fullname:{
        fname:"Goust",
        lname:"Shabrish"
    }
}

console.log(regularuser.name);
console.log(regularuser.fullname.fname);

const obj1={1:'one',2:'two'};
const obj2={3:"three",4:'four'};
const obj3={obj1,obj2};//It will add exactly as is as a object i.e. {{},{}}
const obj4=Object.assign({},obj1,obj2);
const obj5={...obj1,...obj2};




//Object Destructuring 
const obj6={
    objFullName :"Shabrish"
}

const {objFullName}=obj6;
const {objFullName:FN}=obj6;

