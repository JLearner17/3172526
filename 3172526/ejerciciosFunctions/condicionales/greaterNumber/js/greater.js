/* Titulo: Greater number
Autor: Julian
Fecha: 10 de Octubre 2025*/

function greaterNumber(numberOne, numberTwo) {
    if (numberOne === numberTwo) return 'Numbers are equals';
    return numberOne > numberTwo ? 'Number one is greater' : 'Number two is greater'
}

function myFunction(greater) {
    document.getElementById("result").innerHTML = greater;
}

function operation() {
    let numberOne = parseFloat(document.getElementById("numberOne").value);
    let numberTwo = parseFloat(document.getElementById("numberTwo").value);

    if (isNaN(numberOne) || isNaN(numberTwo)) {
        document.getElementById("result").innerHTML = `Enter valid numbers`;
    } else {
        let greater = greaterNumber(numberOne, numberTwo);
        myFunction(greater)
    }
}

