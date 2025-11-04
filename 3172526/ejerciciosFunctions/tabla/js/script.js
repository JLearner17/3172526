let results = [];

function multiplication(tableOf, iteration) {
    return tableOf * iteration;
}

function table() {
    results = [];

    const tableOf = parseInt(document.getElementById("tableOf").value);
    const tableUntil = parseInt(document.getElementById("tableUntil").value);
    const multiplicator = parseInt(document.getElementById("multiplicator").value);

    let even = 0;
    let odd = 0;
    let countTenTwenty = 0;
    let countTwentyFifty = 0;
    let countMFifty = 0;

    for (let i = tableOf; i <= tableUntil; i++) {
        for (let j = 1; j <= multiplicator; j++) {
            const result = multiplication(i, j);
            const mod = result % 2 === 0 ? "Buzz" : "Bass";

            if (result % 2 === 0) {
                even++;
            } else {
                odd++;
            }
            if (result >= 10 && result < 20) {
                countTenTwenty = countTenTwenty + 1;
            } else if (result >= 20 && result < 50) {
                countTwentyFifty = countTwentyFifty + 1;
            } else if (result >= 50) {
                countMFifty = countMFifty + 1;
            }

            results.push({
                tableOf: i,
                iteration: j,
                result,
                mod
            });
        }
    }

    return {tableOf, tableUntil, even, odd, countTenTwenty, countTwentyFifty, countMFifty};
}

function renderTables() {
    const tittle = document.getElementById("tittle");
    tittle.classList.add("text-center", "mb-3");
    tittle.textContent = "Tablas"
	const tablesContainer = document.getElementById("tables-container");
	tablesContainer.innerHTML = "";

	const { tableOf, tableUntil, even, odd, countTenTwenty, countTwentyFifty, countMFifty} = table();

	const showBuzzBass = document.getElementById("showBuzzBass").checked;
	const showEvenOdd = document.getElementById("showEvenOdd").checked;
	const showResultsBetween = document.getElementById("showResultsBetween").checked;

	for (let i = tableOf; i <= tableUntil; i++) {
		const tableDiv = document.createElement("div");
		tableDiv.classList.add("p-2", "border", "rounded", "bg-white", "table-block");

		const title = document.createElement("h3");
		title.classList.add("fs-4", "text-center");
		title.textContent = `Tabla del ${i}`;
		tableDiv.appendChild(title);

		results
			.filter((r) => r.tableOf === i)
			.forEach(({ tableOf, iteration, result, mod }) => {
				const resultDiv = document.createElement("div");
				resultDiv.classList.add("text-center");

				let text = `${tableOf} x ${iteration} = ${result}`;
				if (showBuzzBass) text += ` - ${mod}`;
				resultDiv.textContent = text;

				tableDiv.appendChild(resultDiv);
			});
		tablesContainer.appendChild(tableDiv);
	}

	if (showEvenOdd) {
		const evenOdd = document.createElement("div");
		evenOdd.classList.add("text-center", "mt-3", "mb-3", "fw-bold", "w-100");
		evenOdd.textContent = `Total de Pares: ${even} | Total de Impares: ${odd}`;
		tablesContainer.appendChild(evenOdd);
	}
    if (showResultsBetween) {
		const summary = document.createElement("div");
		summary.classList.add("text-center", "mb-3", "fw-bold", "w-100");
		summary.innerHTML = `Results between 10 and 20: ${countTenTwenty}<br>
        Results between 20 and 50: ${countTwentyFifty}<br>
        Results greater than 50: ${countMFifty}`;
		tablesContainer.appendChild(summary);
    }
}
