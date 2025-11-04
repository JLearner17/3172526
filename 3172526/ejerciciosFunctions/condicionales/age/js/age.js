/*titulo: Age - Functions
autor: Julian
fecha: 10 de Octubre 2025
*/

function ageCalc(birth, actualYear) {
    return actualYear-birth;
}

function older(age) {
    return age >= 18 ? 'Over age' : 'Under age';
}

function myFunction(age, old) {
    document.getElementById("result").innerHTML = `Age: ${age} - ${old}`
}

function operation() {
    let actualYear = parseFloat(document.getElementById("actualYear").value);
    let birth = parseFloat(document.getElementById("birth").value);

    if (isNaN(actualYear) || isNaN(birth)) {
        document.getElementById("result").innerHTML = `Enter valid numbers`
    } 

    let age = ageCalc(birth, actualYear)
    let old = older(age)
}