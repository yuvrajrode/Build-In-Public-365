// Functions

function nice(name){
    console.log("Hey " + name + " is nice")
    console.log("Hey " + name + " is handsome")
    console.log("Hey " + name + " is a hardcore trainer")
    console.log("Hey " + name + " is a gamer")
}

nice("Yuvraj")




function sum(a,b){
    // console.log(a+b)
    return a+b
}

result1 = sum(5,6)
result2 = sum(1,8)
result3 = sum(6,5)

console.log("Sum of this numbers is", result1)
console.log("Sum of this numbers is", result2)
console.log("Sum of this numbers is", result3)

const func = (x) =>{
    console.log("This is", x)
}

func(45)
func(25)
func(42)