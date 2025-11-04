/* Titulo: Final notes
Autor: Julian
Fecha: 22 de septiembre 2025*/

let noteOne = 4;
let noteTwo = 3;
let noteThree = 3;
let gradePercentageOne;
let gradePercentageTwo;
let gradePercentageThree;
let totalGrade;

gradePercentageOne = noteOne * 0.2;
gradePercentageTwo = noteTwo * 0.35;
gradePercentageThree = noteThree * 0.45;

totalGrade = gradePercentageThree + gradePercentageTwo + gradePercentageOne;

if(totalGrade>=4.5){
	console.log("Superior: " +totalGrade);
}
else if(totalGrade>=3.5){
	console.log("Good:" +totalGrade)
}
else if (totalGrade>=3){
	console.log("Media: " +totalGrade)
}
else {
	console.log("Bad: " +totalGrade)
}


