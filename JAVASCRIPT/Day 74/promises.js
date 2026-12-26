console.log('This is promises');

let prom1 = new Promise((resolve, reject)=>{
    let a = Math.random()
    if(a<0.5){
        reject("Yuvraj the random number is less than 0.5")
    }
    else{
        setTimeout(() => {
            console.log('Yes im done');
            resolve("Yuvraj")
        }, 1000);
    }
})


let prom2 = new Promise((resolve, reject)=>{
    let a = Math.random()
    if(a<0.5){
        reject("Yuvraj the random number is less than 0.5")
    }
    else{
        setTimeout(() => {
            console.log('Yes im done 2');
            resolve("Yuvraj 2")
        }, 1000);
    }
})


let prom3 = new Promise((resolve, reject)=>{
    let a = Math.random()
    if(a<0.5){
        reject("Yuvraj the random number is less than 0.5")
    }
    else{
        setTimeout(() => {
            console.log('Yes im done 3');
            resolve("Yuvraj 3")
        }, 1000);
    }
})


let prom4 = new Promise((resolve, reject)=>{
    let a = Math.random()
    if(a<0.5){
        reject("Yuvraj the random number is less than 0.5")
    }
    else{
        setTimeout(() => {
            console.log('Yes im done 4');
            resolve("Yuvraj 4")
        }, 1000);
    }
})


let prom5 = new Promise((resolve, reject)=>{
    let a = Math.random()
    if(a<0.5){
        reject("Yuvraj the random number is less than 0.5")
    }
    else{
        setTimeout(() => {
            console.log('Yes im done 5');
            resolve("Yuvraj 5")
        }, 1000);
    }
})


let p3 = Promise.allSettled([prom1,prom2,prom3,prom4,prom5])
p3.then((a)=>{
    console.log(a);     
}).catch((err)=>{
    console.log(err);
})
