let msga

html =  `
<div class="container">
</div>
`
document.body.innerHTML = html;

let a = document.querySelector(".container")

async function msg(message) {
    let m = Math.ceil((Math.random()*7)) * 1000
    await new Promise (resolve =>{
        setTimeout(() => {
            msga = message
            a.innerHTML += `<h2>$ ${msga}...</h2>`
            resolve()
        }, m);    
    })
}

async function main() {
    let arr = ["Initializing Hacking", "Reading your Files", "Password is Detected", "Sending all Password and personal file to server", "Cleaning up"]
    for (const element of arr)   {
        await msg(element);
    }
}

main()