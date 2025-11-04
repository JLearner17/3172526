/*titulo: Salary
autor: Julian
fecha: 22 de sep 2025
*/

let salary;
let totalSalary;
let arl;
let health;
let pension;
let salaryMin=1600000;
let daysWork=25;
let dayValue=300000;
let payTotal;
let transport = 0;
let retention = 0;
let deductibleTotal;

salary=daysWork*dayValue;
console.log("Salary: " +salary);
 
arl = salary * 0.12;
pension = salary * 0.16;
health = salary * 0.052;

if (salary<=2*salaryMin){
    transport = 114000
} else if (salary>4*salaryMin) {
    retention = salary*0.04;
    console.log('Retention discount: '+retention)
}

console.log("Arl discount: " + arl);
console.log("Health discount: " + health);
console.log("Pension discount: " + pension);

deductibleTotal = arl+health+pension+retention;
totalSalary=(salary+transport)-deductibleTotal

console.log("Total salary with discounts: " +totalSalary);