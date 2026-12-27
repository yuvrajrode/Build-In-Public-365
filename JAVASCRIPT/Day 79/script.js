// let obj = {
//     a: 5,
//     b: "Yuvraj"
// }

// console.log(obj);

// let animal = {
//     eats: true
// }

// let rabbit = {
//     jumps: true
// }

// rabbit.__proto__ = animal
// console.log(rabbit);

class Animal{
    constructor(name){
        this.name = name
        console.log('Object is running...');
    }

    eats(){
        console.log('Kha raha hu bc');
    }

    jumps(){
        console.log('kuud raha hu bc');
    }
}


class Lion extends Animal{
    constructor(name){
        super(name)
        console.log("Lion hahahhahahaa")    
    }

    eats(){
        super.eats()
        console.log('Kha raha hu bc roar');
    }
}

let a = new Animal("Bunny")
console.log(a);

let l = new Lion("Sheru")
console.log(l);

