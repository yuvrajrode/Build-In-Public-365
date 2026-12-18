let arrr = [45,23,89,45,56,32]

// let newArr = []
// for (let index = 0; index < arrr.length; index++) {
//     const element = arrr[index];
//     newArr.push(element)
// }

// console.log(newArr)


let newArr = arrr.map((value) =>{
    return value**2
})

console.log(newArr)

const greaterThanFourty = (e) =>{
    if(e>40) {
        return true
    }
    return false
}

console.log(arrr.filter(greaterThanFourty))



let arr2=[1,2,3,4,5,6]

const red = (a,b) =>{
    return a+b
}

console.log(arr2.reduce(red))


console.log(Array.from("Yuvraj"))