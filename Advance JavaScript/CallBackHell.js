function step1(data,step2)
{
    console.log("Step 1");
    step2();
}
function step2(){
    console.log("Step 2");
}
step1(1,()=>{
    step2();
}
)



function hello(){
    setTimeout(function say(){
        console.log("hello World");
    },5000);
}
function name()
{
    setTimeout(function say(){
        console.log("Hello Shabrish");
    },5000);
}

async function helloasync(){
    console.log("hiii1");
    await hello();
    console.log("hiii2");
    await name();
     console.log("hiii3");
}
helloasync();