const a = 5

// FOR lOOP 
const forFact = (input) => {
    let fact = 1
    for (let index = 1; index <= input; index++) {
        fact = fact * index
    }
    return fact
}

console.log(forFact(a))


// REDUCE lOOP 
const reduceFact = (input) => {
    let arr = Array.from(Array(input+1).keys())
    let c = arr.slice(1,).reduce((a,b) => a*b);
    return c
}

console.log(reduceFact(a))