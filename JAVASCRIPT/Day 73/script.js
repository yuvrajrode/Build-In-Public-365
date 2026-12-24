let buttons = document.querySelectorAll(".btn")
let in1 = ""
let op = ""
let in2 = ""
let res = document.querySelector(".result")

buttons.forEach((bttn) =>{
    bttn.addEventListener("click", ()=>{
        if(bttn.dataset.nm){
            if(op == ""){
                screen.append(bttn.textContent)
                in1 += bttn.textContent
            }
            else{
                screen.append(bttn.textContent)
                in2 += bttn.textContent
            }
        }

        if(bttn.dataset.op){
            screen.append(bttn.textContent)
            op = bttn.dataset.op
        }
    })
})


res.addEventListener("click", ()=>{
    screen.textContent = r(in1,op,in2)
})


let clear = document.querySelector(".clear")
let screen = document.querySelector(".screen")

clear.addEventListener("click", () =>{
    in1=""
    op=""
    in2=""
    screen.innerHTML=""
})


function r(in1,op,in2){
    switch(op){
        case "+":
            return Number(in1) + Number(in2)
        case "-":
            return Number(in1) - Number(in2)
        case "*":
            return Number(in1) * Number(in2)
        case "/":
            return Number(in1) / Number(in2)
    }
}