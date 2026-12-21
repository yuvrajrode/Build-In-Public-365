let box = document.body.firstElementChild.children

for (let index = 0; index <box.length; index++) {
    var randColor = Math.random()
    var randBgColor = Math.random()

    if(randColor<0.25){
        box[index].style.color = "red";
    }
    else if(randColor<0.5){
        box[index].style.color = "yellow";
    }
    else if(randColor<0.75){
        box[index].style.color = "blue";
    }
    else{
        box[index].style.color = "pink";
    }

    if(randBgColor<0.25){
        box[index].style.backgroundColor = "black";
    }
    else if(randBgColor<0.5){
        box[index].style.backgroundColor = "white";
    }
    else if(randBgColor<0.75){
        box[index].style.backgroundColor = "green";
    }
    else{
        box[index].style.backgroundColor = "violet";
    }
}