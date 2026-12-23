function checkViews (views){
    if(views >= 1000000){
        return (views/1000000).toFixed(1)+"M views"
    }
    else if(views>=1000){
        return (views/1000).toFixed(1)+"K views"
    }
    else{
        return views + "views"
    }
}

let boxes = document.querySelector(".boxes")
const firstCard = boxes.querySelector(".box");
let isFirstCard = true;


function createCard(title, cName, views, monthOld, duration, thumbnail){
    let card;
    if (isFirstCard) {
        card = firstCard;
        isFirstCard = false;
    } else {
        card = firstCard.cloneNode(true);
        boxes.appendChild(card);
    }


    let box = document.querySelector(".boxes")
    let image = document.querySelector(".tm")
    let time = document.querySelector(".time")
    let heading = document.querySelector(".title")
    let name = document.querySelector(".channel")
    let vw = document.querySelector(".views")
    let mon = document.querySelector(".month")
    
    image.src = thumbnail 
    time.innerHTML = duration
    heading.innerHTML = title
    name.innerHTML = cName
    vw.innerHTML = checkViews(views)
    mon.innerHTML = monthOld +" months ago"

}


createCard("Introduction to Backend | Sigma Web Dev video #2", "CodeWithHarry", 560000, 7, "31:22", "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg")

let add = document.querySelector("#add")

add.addEventListener("click", ()=>{
    title = prompt("Enter title")
    cName = prompt("Enter channel name")
    views = prompt("Enter views")
    monthOld = prompt("Enter month")
    duration = prompt("Enter duration")
    thumbnail = prompt("Enter thumbnail")

    createCard(title, cName, views, monthOld, duration, thumbnail)
})