/* Ejercicio: Average
   Autor: Julian*/

function gradeCalc(gradeOne, gradeTwo, gradeThree) {
    return (gradeOne+gradeTwo+gradeThree)/3;
}

function myFunction(average) {
    document.getElementById("result").innerHTML = `Result: ${average}`
}

function operation() {
    let gradeOne = parseFloat(document.getElementById("gradeOne").value);
    let gradeTwo = parseFloat(document.getElementById("gradeTwo").value);
    let gradeThree = parseFloat(document.getElementById("gradeThree").value);

    if (isNaN(gradeOne) || isNaN(gradeTwo) || isNaN(gradeThree)) {
        document.getElementById("result").innerHTML = "Please enter valid numbers.";
        return
    } else {
        let average = gradeCalc(gradeOne, gradeTwo, gradeThree).toFixed(2);
        myFunction(average);
    }
}
