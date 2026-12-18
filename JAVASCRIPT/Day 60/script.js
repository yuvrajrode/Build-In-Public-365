let a1 = "Crazy"
let a2 = "Amazing"
let a3 = "Fire"


let s1 = "Engine"
let s2 = "Foods"
let s3 = "Garments"


let an1 = "Bros"
let an2 = "Limited"
let an3 = "Hub"


var a = Math.floor(Math.random() * 3)
var s = Math.floor(Math.random() * 3)
var an = Math.floor(Math.random() * 3)


var fa
var fs
var fan


if(a==0){
    fa = a1
}
else if(a==1){
    fa = a2
}
else if(a==2){
    fa = a3
}


if(s==0){
    fs = s1
}
else if(s==1){
    fs = s2
}
else if(s==2){
    fs = s3
}


if(an==0){
    fan = an1
}
else if(an==1){
    fan = an2
}
else if(an==2){
    fan = an3
}


console.log(`${fa} ${fs} ${fan}`)