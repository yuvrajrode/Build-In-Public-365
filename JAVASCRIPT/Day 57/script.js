/*
Create a faulty calculator using Javascript

This is Calculator does following:
1. It takes two numbers as an input from the user
2. It performs wrong operations are as follows:

+  ----->  -
*  ----->  +
-  ----->  /
/  ----->  **

It performs wrong operation 10% of the times
*/



function add(a,b,c){
    if(c){
        return a+b
    }
    else{
        return a-b
    }
}


function sub(a,b,c){
    if(c){
        return a-b
    }
    else{
        return a/b
    }
}



function mul(a,b,c){
    if(c){
        return a*b
    }
    else{
        return a+b
    }
}



function div(a,b,c){
    if(c){
        return a/b
    }
    else{
        return a**b
    }
}


var x = Number(prompt("Enter first number "))
var y = Number(prompt("Enter second number "))
var r = prompt("Enter your choice(+,-,*,/) :")

z = (Math.random()) > 0.1
console.log("First number ", x)
console.log("Second number ", y)

if(r == "+"){
    console.log(add(x,y,z))
}
else if(r == "-"){
    console.log(sub(x,y,z))
}
else if(r == "*"){
    console.log(mul(x,y,z))
}
else if(r == "/"){
    console.log(div(x,y,z))
}
else{
    console.log("Wrong Choice")
}
