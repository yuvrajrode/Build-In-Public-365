async function sleep() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(45)
        }, 1000);
    })
}


function sum(a,b,c) {
    return a+b+c
}


(async function main(){
    // let a = await sleep()
    // console.log(a);
    // let b = await sleep()
    // console.log(b);

    // let [x,y,...z] = [4,5,45,65,46]
    // console.log(x,y,z);   
    
    let obj ={
        a: 5,
        b: 6
    }

    let {a,b} = obj

    console.log(a,b);

    let arr = [45,56,48]
    // console.log(arr[0] + arr[1] + arr[2])
    console.log(sum(arr[0],arr[1],arr[2]))
    console.log(sum(...arr))
})()
