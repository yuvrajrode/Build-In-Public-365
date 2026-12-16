var num = Number(prompt("Enter a Number: "))
console.log(`Number: ${num}`)


num %2 == 0 ? console.log(`Type: Even`) : console.log(`Type: Odd`)


if(num > 0){
    console.log("Sign: Positive")
}
else if(num < 0){
    console.log("Sign: Negative")
}
else{
    console.log("Sign: Zero")
}


console.log(`Square: ${num*num}`)


console.log(`Cube: ${num*num*num}`)


for (let i = 1; i <= 10; i++) {
    console.log(`${num} x ${i} = ${num*i}`)
}