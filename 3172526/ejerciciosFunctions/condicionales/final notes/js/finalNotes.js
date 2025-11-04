/* Titulo: Final notes
Autor: Julian
Fecha: 10 de Octubre 2025*/



function gradeCalc(gradeOne, gradeTwo, gradeThree){
	gradePercentOne = gradeOne * 0.2;
	gradePercentTwo = gradeTwo * 0.35;
	gradePercentThree = gradeThree * 0.45;

	return gradePercentOne + gradePercentTwo + gradePercentThree;
}

function average(totalGrade) {
    let gradeAverage = ""
	if (totalGrade>=4.5) {
		gradeAverage += 'Superior';
	} else if (totalGrade>=3.5) {
		gradeAverage += 'Good'
	} else if (totalGrade>=3) {
        gradeAverage += 'Media'
	} else {
        gradeAverage += 'Bad'
	}
	return gradeAverage;
}

function myFunction(totalGrade, averageEvaluated) {
    document.getElementById("result").innerHTML = `Average: ${totalGrade} - ${averageEvaluated}`
}

function operation() {
    let gradeOne = parseFloat(document.getElementById("gradeOne").value);
    let gradeTwo = parseFloat(document.getElementById("gradeTwo").value);
    let gradeThree = parseFloat(document.getElementById("gradeThree").value);

    if (isNaN(gradeOne) || isNaN(gradeTwo) || isNaN(gradeThree)) {
        document.getElementById("result").innerHTML = "Please enter valid numbers.";
        return
    } else {
        let totalGrade = gradeCalc(gradeOne, gradeTwo, gradeThree).toFixed(2);
        let averageEvaluated = average(totalGrade)
        myFunction(totalGrade, averageEvaluated);
    }
}
