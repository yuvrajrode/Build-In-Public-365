// USING FOR
var input = prompt("Enter Number")
var res = 1

for (let index = input; index > 0; index--) {
    res = res * index
}

console.log("Factorial (using for loop) ",res)


// USING REDUCE
const numbers = Array.from({length:input}, (_,i) => i+1)
const fact = numbers.reduce((acc,num) => acc*num, 1)

console.log("Factorial (using reduce) ", fact)