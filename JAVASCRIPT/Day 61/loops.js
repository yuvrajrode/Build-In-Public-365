// LOOPS
var a6 = [12,45,89,45,12,23,45]

// for (let index = 0; index < a6.length; index++) {
//     const element = a6[index];
//     console.log(element)
// }


// a6.forEach((value,index,a6) => {
//     console.log(value,index,a6)
// });


obj = {
    a:5,
    b:6,
    c:8
}

// for (const key in obj) {
//     if (!Object.hasOwn(obj, key)) continue;
    
//     const element = obj[key];
//     console.log(key,element)
// }


for (const element of a6) {
    console.log(element)
}