// async function getData(){
//     return new Promise((resolve, reject)=>{
//         setTimeout(() => {
//             resolve(455)
//         }, 2500);
//     })
// }


async function getData(){
    let a = await fetch('https://jsonplaceholder.typicode.com/posts/1')
    let data = await(a.text())
    return data
}


async function main() {
    console.log('Loading Modules');
    
    console.log('Do something else');
    
    console.log('Load something');
    
    console.log('Load Data');
    
    let data = await getData()
    
    console.log(data);
    
    console.log('Process Data');
    
    console.log('task 2');    
}

main()

// data.then((v)=>{
//     console.log('Process Data');
//     console.log('task 2');
// })


