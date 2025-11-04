document.addEventListener("DOMContentLoaded", function () {
    const tbody = document.querySelector("tbody");
    const columnas = 5;
    const filas = 5;
    let bingo = [];

    for (let col = 0; col < columnas; col++) {
        let columna = [];
        let inicio = col * 15 + 1;

        while (columna.length < filas) {
            let num = Math.floor(Math.random() * 15) + inicio;
            if (!columna.includes(num)) {
                columna.push(num);
            }
        }
        console.log(columna);
        bingo.push(columna);
    }

    for (let fila = 0; fila < filas; fila++) {
        for (let col = 0; col < columnas; col++) {
            let cell = tbody.rows[fila].cells[col];

            if (fila === 2 && col === 2) {
                cell.textContent = "Free";
            } else {
                cell.textContent = bingo[col][fila];
            }
        }
    }

    const posicionesX = [
        [0, 0], [0, 4],
        [1, 1], [1, 3],
        [2, 2],
        [3, 1], [3, 3],
        [4, 0], [4, 4]
    ];

    const posicionesL = [
        [0, 0], [1, 0], [2, 0], [3, 0], [4, 0],
        [4, 1], [4, 2]
    ]

    const posicionesJ = [
        [0, 4], [1, 4], [2, 4], [3, 4], [4, 4],
        [4, 3]
    ]

    const posicionesI = [
        [4, 0], [4, 1], [4, 2], [4, 3], [4, 4],
        [0, 0], [0, 1], [0, 2], [0, 3], [0, 4],
        [1, 2], [2, 2], [3, 2]
    ]

    crearTablaLetra("tabla-x", posicionesX, bingo);
    crearTablaLetra("tabla-l", posicionesL, bingo);
    crearTablaLetra("tabla-j", posicionesJ, bingo);
    crearTablaLetra("tabla-i", posicionesI, bingo);
});

function crearTablaLetra(id, posiciones, bingo) {
    const tabla = document.querySelector(`#${id} tbody`);
    tabla.innerHTML = "";

    for (let fila = 0; fila < 5; fila++) {
        const tr = document.createElement("tr");

        for (let col = 0; col < 5; col++) {
            const td = document.createElement("td");
            td.classList.add("border-own");

            if (posiciones.some(pos => pos[0] === fila && pos[1] === col)) {
                td.textContent = bingo[col][fila];
            }
            tr.appendChild(td);
        }
        tabla.appendChild(tr);
    }
}