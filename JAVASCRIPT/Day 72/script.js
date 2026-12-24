let button = document.querySelector("#btn")

// button.addEventListener("click", ()=>{
//     document.querySelector(".box").innerHTML = "<b>Enjoy your single click</b>"
// })

button.addEventListener("dblclick", ()=>{
    document.querySelector(".box").innerHTML = "<b>Enjoy your double click</b>"
})

button.addEventListener("contextmenu", ()=>{
    alert("Dont hack us by right click")
})

document.addEventListener("keydown", (e)=>{
    console.log(e.key)    
})