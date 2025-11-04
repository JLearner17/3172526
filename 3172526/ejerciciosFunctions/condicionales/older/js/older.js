/*titulo: Older - Functions
autor: Julian
fecha: 10 de Octubre 2025
*/


function older(ageOne, ageTwo, ageThree) {
    let result = [];

    if (ageOne >= 18) {
        result.push(' Person one is over age');
    } else {
        result.push(' Person one is under age');
    } 
    if (ageTwo >= 18) {
        result.push(' Person two is over age');
    } else {
        result.push(' Person two is under age');
    }   
    if (ageThree >= 18) {
        result.push(' Person three is over age');
    } else {
        result.push(" Person three is under age");
    }
    return result;
}

function averageCalc(ageOne, ageTwo, ageThree) {
    let averageAge = (ageOne + ageTwo + ageThree) / 3;
    if (averageAge >= 18) {
        return 'The group is over age.';
    } else {
        return 'The group is under age.';
    }
}

function myFunction(overAge, group) {
    document.getElementById("result").innerHTML = `${overAge} - ${group}`
}

function operation() {
    let ageOne = parseFloat(document.getElementById("ageOne").value);
    let ageTwo = parseFloat(document.getElementById("ageTwo").value);
    let ageThree = parseFloat(document.getElementById("ageThree").value);

    if (isNaN(ageOne) || isNaN(ageTwo) || isNaN(ageThree)) {
        document.getElementById("result").innerHTML = "Enter valid numbers"
    } else {
        let overAge = older(ageOne, ageTwo, ageThree);
        let group = averageCalc(ageOne, ageTwo, ageThree);
        myFunction(overAge, group)
    }
}

