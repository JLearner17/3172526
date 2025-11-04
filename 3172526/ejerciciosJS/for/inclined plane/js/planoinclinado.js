/*Titulo: Angle in an inclined plane
Autor: Julian
Fecha: 25 de septiembre 2025*/

let angleOne = prompt("Enter the lower angle")
let angleTwo = prompt("Enter the greater angle") 
let mass = prompt("Enter a mass")
const gravity = 9.81
let parallelForce

for(angleOne = angleOne; angleOne <= angleTwo; angleOne++){
    radianes = (angleOne * Math.PI) / 180
    parallelForce = mass * gravity * Math.sin(radianes)
    console.log(`The parallel force of angle ${angleOne} is: ${parallelForce}`)
}


