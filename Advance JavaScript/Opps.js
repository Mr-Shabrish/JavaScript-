const users={
    username:"shabrish",
    password:"12345",
    getUserDetails:function(){
        console.log(this.username);
        console.log(this.password);
    }
}
 

function user(username,age)
{
    this.username=username;
    this.age=age;
    this.Getinfo=function(){
        console.log(`Username ${this.username} : Age ${this.age}`);
        
    }
}
const user1=new user("shabrish",21);
const user2=new user("Mohan",45);
console.log(user1);
console.log(user2);
console.log(user1.constructor);

