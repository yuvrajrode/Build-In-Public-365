console.log("Tutorial on Loops")

let a=1

// For loop
for (let i = 0; i < 100; i++) {
    console.log(a + i)
}

let obj = {
    name: "Yuvraj",
    role: "Gamer",
    game: "Cyberpunk"
}

// For in loop
for (const key in obj) {
    const element = obj[key];
    console.log(key, element)
    
}

// For of loop
for (const c of "Yuvraj") {
    console.log(c)
}


// While Loop
let i = 0
while (i<6) {
    console.log(i)
    i++
}


// Do-While Loop
i = 10
do{
    console.log(i)
    i++
}
while(i<16)