for(let i=0;i<=100;i++)
{
    console.log(i);
    
}


let x=10;
while(x<=20)
{
     console.log(x);
     x++;
}


let arr=[1,2,3,4,5,6,7,8,9,10];
for(let i of arr)
{
    console.log(i);
}


let str="Shabrish";
for(let s of str)
{
    console.log(s);
}

const map=new Map();
map.set('1',"India");
map.set('2',"Aus");
for(let [key,val]of map)
{
    console.log(key,val);
}