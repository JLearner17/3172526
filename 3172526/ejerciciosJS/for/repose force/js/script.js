/*
Descripcion: Primera Ley de Newton
Autor: Julian Ospino
Fecha: 25 de septiembre 2024
*/

let iteration;
let Force;
let result;
let numberForces = prompt("How many calculates do you want to do?");

for (iteration = 1; iteration <= numberForces; iteration++) {
  Force = parseFloat(prompt(`Enter a force #${iteration}:`));
  if (Force == 0) {
    console.log("The force "+iteration+" is 0 - Repose.")
  } else {
  console.log("The force "+iteration+ " is not 0 - Uniform movement")
  }
  console.log(`Force #${iteration} = ${Force}`);
}