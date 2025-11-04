/* Ejercicio: Salary - Function
   Fecha: 9 de octubre 2025
   Autor: Julian*/

function salaryCalc(daysWorked, dayValue) {
    return daysWorked * dayValue;
}

function calculateDiscounts(salary) {
    const arlDiscount = salary * 0.052;
    const pensionDiscount = salary * 0.16;
    const healthDiscount = salary * 0.12;
    const totalDiscount = arlDiscount + pensionDiscount + healthDiscount;

    return {
        arlDiscount,
        pensionDiscount,
        healthDiscount,
        totalDiscount
    };
}

function transportCalc(salary, minimumWage) {
    return salary <= 2 * minimumWage ? 114000 : 0;
}

function retentionCalc(salary, minimumWage) {
    return salary >= 4 * minimumWage ? salary * 0.04 : 0;
}

function totalSalaryCalc(salary, discounts, transport, retention) {
    return (salary+transport)-(discounts.totalDiscount+retention)
}

function myFunction(salary, discounts, totalSalary) {
    document.getElementById("result").innerHTML = `
    Salary: ${salary}<br>
    Discounts: <br>
    - Arl discount: ${discounts.arlDiscount}<br>
    - Pension discount: ${discounts.pensionDiscount}<br>
    - Health discount: ${discounts.healthDiscount}<br>
    Total discount: ${discounts.totalDiscount}<br>
    Total salary: ${totalSalary}`
}

function operation() {
    let daysWorked = parseFloat(document.getElementById("daysWorked").value)
    let dayValue = parseFloat(document.getElementById("dayValue").value)
    let minimumWage = parseFloat(document.getElementById("minimumWage").value)

    if (isNaN(daysWorked) || isNaN(dayValue) || isNaN(minimumWage)) {
        document.getElementById("result").innerHTML = `Enter valid numbers`
    } else {
        let salary = salaryCalc(daysWorked, dayValue);
        let discounts = calculateDiscounts(salary);
        let transport = transportCalc(salary, minimumWage)
        let retention = retentionCalc(salary, minimumWage)
        let totalSalary = totalSalaryCalc(salary, discounts, transport, retention)
        myFunction(salary, discounts, totalSalary)
    }
}

