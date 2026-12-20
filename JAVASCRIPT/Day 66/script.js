console.log("HELLO")

// let bhupendrajogi = document.getElementsByClassName("box")
// console.log(bhupendrajogi)

// bhupendrajogi[2].style.backgroundColor = "red" 


// document.getElementById("heh").style.backgroundColor = "red"

// document.querySelector(".box").style.backgroundColor = "red" 

// document.querySelectorAll(".box").style.backgroundColor = "red"  // Error 

console.log(document.querySelectorAll(".box"))

document.querySelectorAll(".box").forEach (e =>
    e.style.backgroundColor = "green"
)

e = document.getElementsByTagName("div")

e[2].matches("#heh")

document.querySelector(".container").contains(e[3])