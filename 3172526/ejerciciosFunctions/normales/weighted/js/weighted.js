/* Ejercicio: Weighted
   Autor: Julian*/

// 0.3 0.3 0.4

function gradeOneCalc(gradeOne) {
    return gradeOne * 0.3;
}

function gradeTwoCalc(gradeTwo) {
    return gradeTwo * 0.3;
}

function gradeThreeCalc(gradeThree) {
    return gradeThree * 0.4;
}

function weightedCalc(gradeOne, gradeTwo, gradeThree) {
    let gradeOnePorcent = gradeOneCalc(gradeOne);
    let gradeTwoPorcent = gradeTwoCalc(gradeTwo);
    let gradeThreePorcent = gradeThreeCalc(gradeThree);
    let weightedTotal = gradeOnePorcent+gradeTwoPorcent+gradeThreePorcent;
    return weightedTotal;
}

function myFunction(weighted) {
    document.getElementById("result").innerHTML = `Result: ${weighted}`
}

function operation() {
    let gradeOne = parseFloat(document.getElementById("gradeOne").value);
    let gradeTwo = parseFloat(document.getElementById("gradeTwo").value);
    let gradeThree = parseFloat(document.getElementById("gradeThree").value);

    if (isNaN(gradeOne) || isNaN(gradeTwo) || isNaN(gradeThree)) {
        document.getElementById("result").innerHTML = "Please enter valid numbers.";
        return
    } else {
        let weighted = weightedCalc(gradeOne, gradeTwo, gradeThree)
        myFunction(weighted);
    }
}
