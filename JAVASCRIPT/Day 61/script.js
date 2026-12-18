let arr = [1,2,3,4,5]

// arr[0] = 45
// console.log(arr, typeof arr)
// console.log(arr.length)
// console.log(arr[3])

console.log(arr.toString())
console.log(arr.join(" and "))

arr.pop()
arr.shift()

arr.push("Yuvraj")
arr.push(100)
arr.unshift("Rode")

console.log(arr)
delete arr[5]
console.log(arr)



var a1 = [1,2,3]
var a2 = [1,2,3]
var a3 = [1,2,3]

var comb = a1.concat(a2,a3)
console.log(comb)



var a4 = [56,78,12,45,11,20]
console.log(a4.sort())



var a5 = [45,56,12,23,45,78]
console.log(a5.splice(1,4))
console.log(a5.splice(3))