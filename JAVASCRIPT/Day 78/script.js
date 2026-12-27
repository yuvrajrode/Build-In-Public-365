let a = prompt("Enter first number :")
let b = prompt("Enter second number :")

if(isNaN(a) || isNaN(b)){
    throw new SyntaxError("HEY ENTER NUMBER ONLY")
}
sum = parseInt(a) + parseInt(b)

function main(){
    let x = 1
    try {
        console.log(sum*x);
        return true
    } catch (error) {
        console.log('Error aa gaya bhai');
        return false
    }
    finally{
        console.log('HO gaya code khatam');
    }
}

main()