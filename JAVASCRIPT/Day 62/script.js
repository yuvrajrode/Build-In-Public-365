const i1 = document.querySelector("#in1")
const i2 = document.querySelector("#in2")
const add = document.querySelector("#add")
const sub = document.querySelector("#sub")
const mul = document.querySelector("#mul")
const div = document.querySelector("#div")
const result = document.querySelector(".res")
const clr = document.querySelector(".btn-clr")


add.addEventListener("click", ()=>{
    const valuei1 = Number(i1.value.trim())
    const valuei2 = Number(i2.value.trim())
    var r = valuei1 + valuei2
    result.textContent = `Result: ${r}`
})


sub.addEventListener("click", ()=>{
    const valuei1 = Number(i1.value.trim())
    const valuei2 = Number(i2.value.trim())
    var r = valuei1 - valuei2
    result.textContent = `Result: ${r}`
})


mul.addEventListener("click", ()=>{
    const valuei1 = Number(i1.value.trim())
    const valuei2 = Number(i2.value.trim())
    var r = valuei1 * valuei2
    result.textContent = `Result: ${r}`
})


div.addEventListener("click", ()=>{
    const valuei1 = Number(i1.value.trim())
    const valuei2 = Number(i2.value.trim())
    var r = valuei1 / valuei2
    result.textContent = `Result: ${r}`
})


clr.addEventListener("click", ()=>{
    i1.value=""
    i2.value=""
    result.textContent = `Result:`
})