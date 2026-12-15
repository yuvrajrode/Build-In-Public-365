console.log("Hello I am Conditional Tutorial")

let age = 17
let grace = 2

console.log(age)
console.log(age+grace)
console.log(age-grace)
console.log(age*grace)
console.log(age/grace)
console.log(age%grace)
console.log(age**grace)

if((age+grace)>=18){
    console.log("You can drive")
}

else if(age == 0){
    console.log("Are you kidding ?")
}

else{
    console.log("You cannot drive")
}


let a = 5
let b = 6

let c = (a>b) ? (a+b) : (a-b) 
console.log(c)