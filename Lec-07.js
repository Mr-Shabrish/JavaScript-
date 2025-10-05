(function DB()
{
    console.log("DB Connected");
})();// IIFE => Immediately Invoked Function Expression



(()=>{
    console.log("DB Disconnected");
})();



((name)=>{
    console.log("Name is "+name);
})("Shabrish");
