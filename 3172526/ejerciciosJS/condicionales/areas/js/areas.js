/*Titulo: Areas
Autor: Julian
Fecha: 22 de septiembre 2025*/

let areaOne;
let areaTwo;
let areaThree;

if (areaOne === areaTwo && areaTwo === areaThree) {
   console.log('All areas are equals'); 
} else if (areaOne === areaTwo && areaOne > areaThree) {
   console.log('areaOne and areaTwo are equals and greater than areaThree'); 
} else if (areaOne === areaTwo && areaOne < areaThree) {
   console.log('areaOne and areaTwo are equals and lower than areaThree'); 
} else if (areaOne === areaThree && areaOne > areaTwo) {
   console.log('areaOne and areaThree are equals and greater than areaTwo'); 
} else if (areaOne === areaThree && areaOne < areaTwo) {
   console.log('areaOne and areaThree are equals and lower than areaTwo'); 
} else if (areaTwo === areaThree && areaTwo > areaOne) {
   console.log('areaTwo and areaThree are equals and greater than areaOne'); 
} else if (areaTwo === areaThree && areaTwo < areaOne) {
   console.log('areaTwo and areaThree are equals and lower than areaOne'); 
} else {
   console.log('All areas are different');
}