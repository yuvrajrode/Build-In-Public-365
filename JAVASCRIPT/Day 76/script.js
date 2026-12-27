let data = document.getElementById("text")
let btn = document.getElementById("btn")
let body = document.body

function number(){
    return Math.ceil(Math.random() * 255)
}

let r,g,b

btn.addEventListener("click", ()=>{
    r = number()
    g = number()
    b = number()

    body.style.backgroundColor = `rgb(${r},${g},${b})`
})