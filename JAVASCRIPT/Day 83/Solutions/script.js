// 1. The Magical Sorting Hat:
//    Imagine you are creating a magical sorting hat for a wizard school. Implement a JavaScript function that takes an array of student names and assigns them to one of the four houses (Gryffindor (length less than 6), Hufflepuff(length less than 8), Ravenclaw(length less than 12), or Slytherin(length greater than or equal to 12)) based on the length of their names.


let buddhuLog = ["Hemangi", "Khushi", "Hema", "Yuvraj", "Zalte", "Konichiwaaa", "Panya", "Anjali", "Janhavi", "Suresh", "Aditya", "Ashwin", "Konichiwaaa"]

let house = []

for (const student of buddhuLog) {
    if(student.length < 6){
        house.push("Gryffindor")
    }
    else if (student.length < 8) {
        house.push("Hufflepuff")
    }
    else if (student.length < 12) {
        house.push("Ravenclaw")
    } else {
        house.push("Slytherin")
    }
}

console.log(house);




// 2. The Double Trouble:
//    You are tasked with writing a function that doubles each element in an array. However, there's a catch: if the array contains consecutive duplicate elements, only double one of them.

