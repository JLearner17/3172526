/*titulo: Areas - Functions
autor: Julian
fecha: 10 de Octubre 2025
*/

function areaCalc(sideOne, sideTwo, sideThree) {
    let areaOne = sideOne * sideOne;
    let areaTwo = sideTwo * sideTwo;
    let areaThree = sideThree * sideThree;
    return {
        areaOne,
        areaTwo,
        areaThree
    };
}

function areaEvaluation(areaOne, areaTwo, areaThree) {
    if (areaOne === areaTwo && areaTwo === areaThree) {
        return 'All areas are equals';
    } else if (areaOne === areaTwo && areaOne > areaThree) {
        return 'area one and area two are equals and greater than area three';
    } else if (areaOne === areaTwo && areaOne < areaThree) {
        return 'area one and area two are equals and lower than area three';
    } else if (areaOne === areaThree && areaOne > areaTwo) {
        return 'area one and area three are equals and greater than area two';
    } else if (areaOne === areaThree && areaOne < areaTwo) {
        return 'area one and area three are equals and lower than area two';
    } else if (areaTwo === areaThree && areaTwo > areaOne) {
        return 'area two and area three are equals and greater than area one';
    } else if (areaTwo === areaThree && areaTwo < areaOne) {
        return 'area two and area three are equals and lower than area one';
    } else {
        return 'All areas are different';
    }
}

function myFunction(area, areaEvaluated) {
    document.getElementById("result").innerHTML = `
    Area one: ${area.areaOne} <br>
    Area two: ${area.areaTwo} <br>
    Area three: ${area.areaThree} <br>
    ${areaEvaluated}`
}

function operation() {
    let sideOne = parseFloat(document.getElementById("sideOne").value);
    let sideTwo = parseFloat(document.getElementById("sideTwo").value);
    let sideThree = parseFloat(document.getElementById("sideThree").value);

    if (isNaN(sideOne) || isNaN(sideTwo) || isNaN(sideThree)) {
        document.getElementById("result").innerHTML = "Enter valid numbers"
    } else {
        let area = areaCalc(sideOne, sideTwo, sideThree);
        let areaEvaluated = areaEvaluation(area.areaOne, area.areaTwo, area.areaThree);
        myFunction(area, areaEvaluated)
    }
}
