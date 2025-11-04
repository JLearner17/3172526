function elementCreator(datos) {
    const element = document.createElement("div");
    element.classList.add("element");

    if (datos.category) {
        element.classList.add(datos.category);
    }

    element.style.gridColumn = datos.group;
    element.style.gridRow = datos.period;

    element.innerHTML = `
        <div>${datos.atomicNumber}</div>
        <div class="element-body">
            <div class="symbol-col">${datos.symbol}</div>
            <div class="text-col">
                <div class="name" title="${datos.name}">${datos.name}</div>
                <div class="small" title="${datos.electrons}">${datos.electrons}</div>
            </div>
        </div>
        <div>${datos.atomicWeight}</div>
        <div class="config" title="${datos.config}">${datos.config}</div>
    `;
    element.addEventListener("click", () => {
        showModal(datos);
    });

    return element;
}

function showModal(datos) {
    const modalContainer = document.querySelector(".container-modal");
    modalContainer.innerHTML = "";

    modalContainer.style.display = "flex";

    const modal = document.createElement("div");
    modal.classList.add("modal-own");

    modal.innerHTML = `
        <span class="close-button">&times;</span>
        <h2>${datos.name} (${datos.symbol})</h2>
        <p><strong>Número atómico:</strong> ${datos.atomicNumber}</p>
        <p><strong>Peso atómico:</strong> ${datos.atomicWeight}</p>
        <p><strong>Configuración electrónica:</strong> ${datos.config}</p>
        <p><strong>Electrones por capa:</strong> ${datos.electrons}</p>
    `;

    modalContainer.appendChild(modal);

    modal.querySelector(".close-button").addEventListener("click", () => {
        modalContainer.style.display = "none";
    });

    modalContainer.addEventListener("click", (e) => {
        if (e.target === modalContainer) {
            modalContainer.style.display = "none";
        }
    });
}

const elements = [
    {
        atomicNumber: 1,
        symbol: "H",
        name: "Hydrogen",
        electrons: "1",
        atomicWeight: 1.008,
        config: "1s¹",
        group: 1,
        period: 1,
        category: "nonmetal"
    },
    {
        atomicNumber: 2,
        symbol: "He",
        name: "Helium",
        electrons: "2",
        atomicWeight: 4.0026,
        config: "1s²",
        group: 18,
        period: 1,
        category: "noble-gas"
    },
    {
        atomicNumber: 3,
        symbol: "Li",
        name: "Lithium",
        electrons: "2, 1",
        atomicWeight: 6.94,
        config: "[He] 2s¹",
        group: 1,
        period: 2,
        category: "alkali"
    },
    {
        atomicNumber: 4,
        symbol: "Be",
        name: "Beryllium",
        electrons: "2, 2",
        atomicWeight: 9.0122,
        config: "[He] 2s²",
        group: 2,
        period: 2,
        category: "alkaline-earth"
    },
    {
        atomicNumber: 5,
        symbol: "B",
        name: "Boron",
        electrons: "2, 3",
        atomicWeight: 10.81,
        config: "[He] 2s² 2p¹",
        group: 13,
        period: 2,
        category: "metalloid"
    },
    {
        atomicNumber: 6,
        symbol: "C",
        name: "Carbon",
        electrons: "2, 4",
        atomicWeight: 12.011,
        config: "[He] 2s² 2p²",
        group: 14,
        period: 2,
        category: "nonmetal"
    },
    {
        atomicNumber: 7,
        symbol: "N",
        name: "Nitrogen",
        electrons: "2, 5",
        atomicWeight: 14.007,
        config: "[He] 2s² 2p³",
        group: 15,
        period: 2,
        category: "nonmetal"
    },
    {
        atomicNumber: 8,
        symbol: "O",
        name: "Oxygen",
        electrons: "2, 6",
        atomicWeight: 15.999,
        config: "[He] 2s² 2p⁴",
        group: 16,
        period: 2,
        category: "nonmetal"
    },
    {
        atomicNumber: 9,
        symbol: "F",
        name: "Fluorine",
        electrons: "2, 7",
        atomicWeight: 18.998,
        config: "[He] 2s² 2p⁵",
        group: 17,
        period: 2,
        category: "halogen"
    },
    {
        atomicNumber: 10,
        symbol: "Ne",
        name: "Neon",
        electrons: "2, 8",
        atomicWeight: 20.18,
        config: "[He] 2s² 2p⁶",
        group: 18,
        period: 2,
        category: "noble-gas"
    },
    {
        atomicNumber: 11,
        symbol: "Na",
        name: "Sodium",
        electrons: "2, 8, 1",
        atomicWeight: 22.99,
        config: "[Ne] 3s¹",
        group: 1,
        period: 3,
        category: "alkali"
    },
    {
        atomicNumber: 12,
        symbol: "Mg",
        name: "Magnesium",
        electrons: "2, 8, 2",
        atomicWeight: 24.305,
        config: "[Ne] 3s²",
        group: 2,
        period: 3,
        category: "alkaline-earth"
    },
    {
        atomicNumber: 13,
        symbol: "Al",
        name: "Aluminium",
        electrons: "2, 8, 3",
        atomicWeight: 26.982,
        config: "[Ne] 3s² 3p¹",
        group: 13,
        period: 3,
        category: "post-transition"
    },
    {
        atomicNumber: 14,
        symbol: "Si",
        name: "Silicon",
        electrons: "2, 8, 4",
        atomicWeight: 28.085,
        config: "[Ne] 3s² 3p²",
        group: 14,
        period: 3,
        category: "metalloid"
    },
    {
        atomicNumber: 15,
        symbol: "P",
        name: "Phosphorus",
        electrons: "2, 8, 5",
        atomicWeight: 30.974,
        config: "[Ne] 3s² 3p³",
        group: 15,
        period: 3,
        category: "nonmetal"
    },
    {
        atomicNumber: 16,
        symbol: "S",
        name: "Sulfur",
        electrons: "2, 8, 6",
        atomicWeight: 32.06,
        config: "[Ne] 3s² 3p⁴",
        group: 16,
        period: 3,
        category: "nonmetal"
    },
    {
        atomicNumber: 17,
        symbol: "Cl",
        name: "Chlorine",
        electrons: "2, 8, 7",
        atomicWeight: 35.45,
        config: "[Ne] 3s² 3p⁵",
        group: 17,
        period: 3,
        category: "halogen"
    },
    {
        atomicNumber: 18,
        symbol: "Ar",
        name: "Argon",
        electrons: "2, 8, 8",
        atomicWeight: 39.948,
        config: "[Ne] 3s² 3p⁶",
        group: 18,
        period: 3,
        category: "noble-gas"
    },
    {
        atomicNumber: 19,
        symbol: "K",
        name: "Potassium",
        electrons: "2, 8, 8, 1",
        atomicWeight: 39.098,
        config: "[Ar] 4s¹",
        group: 1,
        period: 4,
        category: "alkali"
    },
    {
        atomicNumber: 20,
        symbol: "Ca",
        name: "Calcium",
        electrons: "2, 8, 8, 2",
        atomicWeight: 40.078,
        config: "[Ar] 4s²",
        group: 2,
        period: 4,
        category: "alkaline-earth"
    },
    {
        atomicNumber: 21,
        symbol: "Sc",
        name: "Scandium",
        electrons: "2, 8, 9, 2",
        atomicWeight: 44.956,
        config: "[Ar] 3d¹ 4s²",
        group: 3,
        period: 4,
        category: "transition"
    },
    {
        atomicNumber: 22,
        symbol: "Ti",
        name: "Titanium",
        electrons: "2, 8, 10, 2",
        atomicWeight: 47.867,
        config: "[Ar] 3d² 4s²",
        group: 4,
        period: 4,
        category: "transition"
    },
    {
        atomicNumber: 23,
        symbol: "V",
        name: "Vanadium",
        electrons: "2, 8, 11, 2",
        atomicWeight: 50.942,
        config: "[Ar] 3d³ 4s²",
        group: 5,
        period: 4,
        category: "transition"
    },
    {
        atomicNumber: 24,
        symbol: "Cr",
        name: "Chromium",
        electrons: "2, 8, 13, 1",
        atomicWeight: 51.996,
        config: "[Ar] 3d⁵ 4s¹",
        group: 6,
        period: 4,
        category: "transition"
    },
    {
        atomicNumber: 25,
        symbol: "Mn",
        name: "Manganese",
        electrons: "2, 8, 13, 2",
        atomicWeight: 54.938,
        config: "[Ar] 3d⁵ 4s²",
        group: 7,
        period: 4,
        category: "transition"
    },
    {
        atomicNumber: 26,
        symbol: "Mn",
        name: "Manganese",
        electrons: "2, 8, 13, 2",
        atomicWeight: 54.938,
        config: "[Ar] 3d⁵ 4s²",
        group: 8,
        period: 4,
        category: "transition"
    },
    {
        atomicNumber: 27,
        symbol: "Co",
        name: "Cobalt",
        electrons: "2, 8, 15, 2",
        atomicWeight: 58.933,
        config: "[Ar] 3d⁷ 4s²",
        group: 9,
        period: 4,
        category: "transition"
    },
    {
        atomicNumber: 28,
        symbol: "Ni",
        name: "Nickel",
        electrons: "2, 8, 16, 2",
        atomicWeight: 58.693,
        config: "[Ar] 3d⁸ 4s²",
        group: 10,
        period: 4,
        category: "transition"
    },
    {
        atomicNumber: 29,
        symbol: "Cu",
        name: "Copper",
        electrons: "2, 8, 18, 1",
        atomicWeight: 63.546,
        config: "[Ar] 3d¹⁰ 4s¹",
        group: 11,
        period: 4,
        category: "transition"
    },
    {
        atomicNumber: 30,
        symbol: "Zn",
        name: "Zinc",
        electrons: "2, 8, 18, 2",
        atomicWeight: 65.38,
        config: "[Ar] 3d¹⁰ 4s²",
        group: 12,
        period: 4,
        category: "transition"
    },
    {
        atomicNumber: 31,
        symbol: "Ga",
        name: "Gallium",
        electrons: "2, 8, 18, 3",
        atomicWeight: 69.723,
        config: "[Ar] 3d¹⁰ 4s² 4p¹",
        group: 13,
        period: 4,
        category: "post-transition"
    },
    {
        atomicNumber: 32,
        symbol: "Ge",
        name: "Germanium",
        electrons: "2, 8, 18, 4",
        atomicWeight: 72.63,
        config: "[Ar] 3d¹⁰ 4s² 4p²",
        group: 14,
        period: 4,
        category: "metalloid"
    },
    {
        atomicNumber: 33,
        symbol: "As",
        name: "Arsenic",
        electrons: "2, 8, 18, 5",
        atomicWeight: 74.922,
        config: "[Ar] 3d¹⁰ 4s² 4p³",
        group: 15,
        period: 4,
        category: "metalloid"
    },
    {
        atomicNumber: 34,
        symbol: "Se",
        name: "Selenium",
        electrons: "2, 8, 18, 6",
        atomicWeight: 78.971,
        config: "[Ar] 3d¹⁰ 4s² 4p⁴",
        group: 16,
        period: 4,
        category: "nonmetal"
    },
    {
        atomicNumber: 35,
        symbol: "Br",
        name: "Bromine",
        electrons: "2, 8, 18, 7",
        atomicWeight: 79.904,
        config: "[Ar] 3d¹⁰ 4s² 4p⁵",
        group: 17,
        period: 4,
        category: "halogen"
    },
    {
        atomicNumber: 36,
        symbol: "Kr",
        name: "Krypton",
        electrons: "2, 8, 18, 8",
        atomicWeight: 83.798,
        config: "[Ar] 3d¹⁰ 4s² 4p⁶",
        group: 18,
        period: 4,
        category: "noble-gas"
    },
    {
        atomicNumber: 37,
        symbol: "Rb",
        name: "Rubidium",
        electrons: "2, 8, 18, 8, 1",
        atomicWeight: 85.4678,
        config: "[Kr] 5s¹",
        group: 1,
        period: 5,
        category: "alkali"
    },
    {
        atomicNumber: 38,
        symbol: "Sr",
        name: "Strontium",
        electrons: "2, 8, 18, 8, 2",
        atomicWeight: 87.62,
        config: "[Kr] 5s²",
        group: 2,
        period: 5,
        category: "alkaline-earth"
    },
    {
        atomicNumber: 39,
        symbol: "Y",
        name: "Yttrium",
        electrons: "2, 8, 18, 9, 2",
        atomicWeight: 88.90584,
        config: "[Kr] 4d¹ 5s²",
        group: 3,
        period: 5,
        category: "transition"
    },
    {
        atomicNumber: 40,
        symbol: "Zr",
        name: "Zirconium",
        electrons: "2, 8, 18, 10, 2",
        atomicWeight: 91.224,
        config: "[Kr] 4d² 5s²",
        group: 4,
        period: 5,
        category: "transition"
    },
    {
        atomicNumber: 41,
        symbol: "Nb",
        name: "Niobium",
        electrons: "2, 8, 18, 12, 1",
        atomicWeight: 92.90637,
        config: "[Kr] 4d⁴ 5s¹",
        group: 5,
        period: 5,
        category: "transition"
    },
    {
        atomicNumber: 42,
        symbol: "Mo",
        name: "Molybdenum",
        electrons: "2, 8, 18, 13, 1",
        atomicWeight: 95.95,
        config: "[Kr] 4d⁵ 5s¹",
        group: 6,
        period: 5,
        category: "transition"
    },
    {
        atomicNumber: 43,
        symbol: "Tc",
        name: "Technetium",
        electrons: "2, 8, 18, 13, 2",
        atomicWeight: 98,
        config: "[Kr] 4d⁵ 5s²",
        group: 7,
        period: 5,
        category: "transition"
    },
    {
        atomicNumber: 44,
        symbol: "Ru",
        name: "Ruthenium",
        electrons: "2, 8, 18, 15, 1",
        atomicWeight: 101.07,
        config: "[Kr] 4d⁷ 5s¹",
        group: 8,
        period: 5,
        category: "transition"
    },
    {
        atomicNumber: 45,
        symbol: "Rh",
        name: "Rhodium",
        electrons: "2, 8, 18, 16, 1",
        atomicWeight: 102.9055,
        config: "[Kr] 4d⁸ 5s¹",
        group: 9,
        period: 5,
        category: "transition"
    },
    {
        atomicNumber: 46,
        symbol: "Pd",
        name: "Palladium",
        electrons: "2, 8, 18, 18",
        atomicWeight: 106.42,
        config: "[Kr] 4d¹⁰",
        group: 10,
        period: 5,
        category: "transition"
    },
    {
        atomicNumber: 47,
        symbol: "Ag",
        name: "Silver",
        electrons: "2, 8, 18, 18, 1",
        atomicWeight: 107.8682,
        config: "[Kr] 4d¹⁰ 5s¹",
        group: 11,
        period: 5,
        category: "transition"
    },
    {
        atomicNumber: 48,
        symbol: "Cd",
        name: "Cadmium",
        electrons: "2, 8, 18, 18, 2",
        atomicWeight: 112.414,
        config: "[Kr] 4d¹⁰ 5s²",
        group: 12,
        period: 5,
        category: "transition"
    },
    {
        atomicNumber: 49,
        symbol: "In",
        name: "Indium",
        electrons: "2, 8, 18, 18, 3",
        atomicWeight: 114.818,
        config: "[Kr] 4d¹⁰ 5s² 5p¹",
        group: 13,
        period: 5,
        category: "post-transition"
    },
    {
        atomicNumber: 50,
        symbol: "Sn",
        name: "Tin",
        electrons: "2, 8, 18, 18, 4",
        atomicWeight: 118.71,
        config: "[Kr] 4d¹⁰ 5s² 5p²",
        group: 14,
        period: 5,
        category: "post-transition"
    },
    {
        atomicNumber: 51,
        symbol: "Sb",
        name: "Antimony",
        electrons: "2, 8, 18, 18, 5",
        atomicWeight: 121.76,
        config: "[Kr] 4d¹⁰ 5s² 5p³",
        group: 15,
        period: 5,
        category: "metalloid"
    },
    {
        atomicNumber: 52,
        symbol: "Te",
        name: "Tellurium",
        electrons: "2, 8, 18, 18, 6",
        atomicWeight: 127.6,
        config: "[Kr] 4d¹⁰ 5s² 5p⁴",
        group: 16,
        period: 5,
        category: "metalloid"
    },
    {
        atomicNumber: 53,
        symbol: "I",
        name: "Iodine",
        electrons: "2, 8, 18, 18, 7",
        atomicWeight: 126.90447,
        config: "[Kr] 4d¹⁰ 5s² 5p⁵",
        group: 17,
        period: 5,
        category: "halogen"
    },
    {
        atomicNumber: 54,
        symbol: "Xe",
        name: "Xenon",
        electrons: "2, 8, 18, 18, 8",
        atomicWeight: 131.293,
        config: "[Kr] 4d¹⁰ 5s² 5p⁶",
        group: 18,
        period: 5,
        category: "noble-gas"
    },
    {
        atomicNumber: 55,
        symbol: "Cs",
        name: "Caesium",
        electrons: "2, 8, 18, 18, 8, 1",
        atomicWeight: 132.91,
        config: "[Xe] 6s¹",
        group: 1,
        period: 6,
        category: "alkali"
    },
    {
        atomicNumber: 56,
        symbol: "Ba",
        name: "Barium",
        electrons: "2, 8, 18, 18, 8, 2",
        atomicWeight: 137.33,
        config: "[Xe] 6s²",
        group: 2,
        period: 6,
        category: "alkaline-earth"
    },
    {
        atomicNumber: 57,
        symbol: "La",
        name: "Lanthanum",
        electrons: "2, 8, 18, 18, 9, 2",
        atomicWeight: 138.91,
        config: "[Xe] 5d¹ 6s²",
        group: 3,
        period: 6,
        category: "lanthanide"
    },
    {
        atomicNumber: 58,
        symbol: "Ce",
        name: "Cerium",
        electrons: "2, 8, 18, 19, 9, 2",
        atomicWeight: 140.12,
        config: "[Xe] 4f¹ 5d¹ 6s²",
        group: 3,
        period: 9,
        category: "lanthanide"
    },
    {
        atomicNumber: 59,
        symbol: "Pr",
        name: "Praseodymium",
        electrons: "2, 8, 18, 21, 8, 2",
        atomicWeight: 140.91,
        config: "[Xe] 4f³ 6s²",
        group: 4,
        period: 9,
        category: "lanthanide"
    },
    {
        atomicNumber: 60,
        symbol: "Nd",
        name: "Neodymium",
        electrons: "2, 8, 18, 22, 8, 2",
        atomicWeight: 144.24,
        config: "[Xe] 4f⁴ 6s²",
        group: 5,
        period: 9,
        category: "lanthanide"
    },
    {
        atomicNumber: 61,
        symbol: "Pm",
        name: "Promethium",
        electrons: "2, 8, 18, 23, 8, 2",
        atomicWeight: 145,
        config: "[Xe] 4f⁵ 6s²",
        group: 6,
        period: 9,
        category: "lanthanide"
    },
    {
        atomicNumber: 62,
        symbol: "Sm",
        name: "Samarium",
        electrons: "2, 8, 18, 24, 8, 2",
        atomicWeight: 150.36,
        config: "[Xe] 4f⁶ 6s²",
        group: 7,
        period: 9,
        category: "lanthanide"
    },
    {
        atomicNumber: 63,
        symbol: "Eu",
        name: "Europium",
        electrons: "2, 8, 18, 25, 8, 2",
        atomicWeight: 151.96,
        config: "[Xe] 4f⁷ 6s²",
        group: 8,
        period: 9,
        category: "lanthanide"
    },
    {
        atomicNumber: 64,
        symbol: "Gd",
        name: "Gadolinium",
        electrons: "2, 8, 18, 25, 9, 2",
        atomicWeight: 157.25,
        config: "[Xe] 4f⁷ 5d¹ 6s²",
        group: 9,
        period: 9,
        category: "lanthanide"
    },
    {
        atomicNumber: 65,
        symbol: "Tb",
        name: "Terbium",
        electrons: "2, 8, 18, 27, 8, 2",
        atomicWeight: 158.93,
        config: "[Xe] 4f⁹ 6s²",
        group: 10,
        period: 9,
        category: "lanthanide"
    },
    {
        atomicNumber: 66,
        symbol: "Dy",
        name: "Dysprosium",
        electrons: "2, 8, 18, 28, 8, 2",
        atomicWeight: 162.50,
        config: "[Xe] 4f¹⁰ 6s²",
        group: 11,
        period: 9,
        category: "lanthanide"
    },
    {
        atomicNumber: 67,
        symbol: "Ho",
        name: "Holmium",
        electrons: "2, 8, 18, 29, 8, 2",
        atomicWeight: 164.93,
        config: "[Xe] 4f¹¹ 6s²",
        group: 12,
        period: 9,
        category: "lanthanide"
    },
    {
        atomicNumber: 68,
        symbol: "Er",
        name: "Erbium",
        electrons: "2, 8, 18, 30, 8, 2",
        atomicWeight: 167.26,
        config: "[Xe] 4f¹² 6s²",
        group: 13,
        period: 9,
        category: "lanthanide"
    },
    {
        atomicNumber: 69,
        symbol: "Tm",
        name: "Thulium",
        electrons: "2, 8, 18, 31, 8, 2",
        atomicWeight: 168.93,
        config: "[Xe] 4f¹³ 6s²",
        group: 14,
        period: 9,
        category: "lanthanide"
    },
    {
        atomicNumber: 70,
        symbol: "Yb",
        name: "Ytterbium",
        electrons: "2, 8, 18, 32, 8, 2",
        atomicWeight: 173.05,
        config: "[Xe] 4f¹⁴ 6s²",
        group: 15,
        period: 9,
        category: "lanthanide"
    },
    {
        atomicNumber: 71,
        symbol: "Lu",
        name: "Lutetium",
        electrons: "2, 8, 18, 32, 9, 2",
        atomicWeight: 174.97,
        config: "[Xe] 4f¹⁴ 5d¹ 6s²",
        group: 16,
        period: 9,
        category: "lanthanide"
    },
    {
        atomicNumber: 72,
        symbol: "Hf",
        name: "Hafnium",
        electrons: "2, 8, 18, 32, 10, 2",
        atomicWeight: 178.49,
        config: "[Xe] 4f¹⁴ 5d² 6s²",
        group: 4,
        period: 6,
        category: "transition"
    },
    {
        atomicNumber: 73,
        symbol: "Ta",
        name: "Tantalum",
        electrons: "2, 8, 18, 32, 11, 2",
        atomicWeight: 180.95,
        config: "[Xe] 4f¹⁴ 5d³ 6s²",
        group: 5,
        period: 6,
        category: "transition"
    },
    {
        atomicNumber: 74,
        symbol: "W",
        name: "Tungsten",
        electrons: "2, 8, 18, 32, 12, 2",
        atomicWeight: 183.84,
        config: "[Xe] 4f¹⁴ 5d⁴ 6s²",
        group: 6,
        period: 6,
        category: "transition"
    },
    {
        atomicNumber: 75,
        symbol: "Re",
        name: "Rhenium",
        electrons: "2, 8, 18, 32, 13, 2",
        atomicWeight: 186.21,
        config: "[Xe] 4f¹⁴ 5d⁵ 6s²",
        group: 7,
        period: 6,
        category: "transition"
    },
    {
        atomicNumber: 76,
        symbol: "Os",
        name: "Osmium",
        electrons: "2, 8, 18, 32, 14, 2",
        atomicWeight: 190.23,
        config: "[Xe] 4f¹⁴ 5d⁶ 6s²",
        group: 8,
        period: 6,
        category: "transition"
    },
    {
        atomicNumber: 77,
        symbol: "Ir",
        name: "Iridium",
        electrons: "2, 8, 18, 32, 15, 2",
        atomicWeight: 192.22,
        config: "[Xe] 4f¹⁴ 5d⁷ 6s²",
        group: 9,
        period: 6,
        category: "transition"
    },
    {
        atomicNumber: 78,
        symbol: "Pt",
        name: "Platinum",
        electrons: "2, 8, 18, 32, 17, 1",
        atomicWeight: 195.08,
        config: "[Xe] 4f¹⁴ 5d⁹ 6s¹",
        group: 10,
        period: 6,
        category: "transition"
    },
    {
        atomicNumber: 79,
        symbol: "Au",
        name: "Gold",
        electrons: "2, 8, 18, 32, 18, 1",
        atomicWeight: 196.97,
        config: "[Xe] 4f¹⁴ 5d¹⁰ 6s¹",
        group: 11,
        period: 6,
        category: "transition"
    },
    {
        atomicNumber: 80,
        symbol: "Hg",
        name: "Mercury",
        electrons: "2, 8, 18, 32, 18, 2",
        atomicWeight: 200.59,
        config: "[Xe] 4f¹⁴ 5d¹⁰ 6s²",
        group: 12,
        period: 6,
        category: "transition"
    },
    {
        atomicNumber: 81,
        symbol: "Tl",
        name: "Thallium",
        electrons: "2, 8, 18, 32, 18, 3",
        atomicWeight: 204.38,
        config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹",
        group: 13,
        period: 6,
        category: "post-transition"
    },
    {
        atomicNumber: 82,
        symbol: "Pb",
        name: "Lead",
        electrons: "2, 8, 18, 32, 18, 4",
        atomicWeight: 207.2,
        config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²",
        group: 14,
        period: 6,
        category: "post-transition"
    },
    {
        atomicNumber: 83,
        symbol: "Bi",
        name: "Bismuth",
        electrons: "2, 8, 18, 32, 18, 5",
        atomicWeight: 208.98,
        config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³",
        group: 15,
        period: 6,
        category: "post-transition"
    },
    {
        atomicNumber: 84,
        symbol: "Po",
        name: "Polonium",
        electrons: "2, 8, 18, 32, 18, 6",
        atomicWeight: 209,
        config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴",
        group: 16,
        period: 6,
        category: "metalloid"
    },
    {
        atomicNumber: 85,
        symbol: "At",
        name: "Astatine",
        electrons: "2, 8, 18, 32, 18, 7",
        atomicWeight: 210,
        config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵",
        group: 17,
        period: 6,
        category: "halogen"
    },
    {
        atomicNumber: 86,
        symbol: "Rn",
        name: "Radon",
        electrons: "2, 8, 18, 32, 18, 8",
        atomicWeight: 222,
        config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶",
        group: 18,
        period: 6,
        category: "noble-gas"
    },
    {
        atomicNumber: 87,
        symbol: "Fr",
        name: "Francium",
        electrons: "2, 8, 18, 32, 18, 8, 1",
        atomicWeight: 223,
        config: "[Rn] 7s¹",
        group: 1,
        period: 7,
        category: "alkali"
    },
    {
        atomicNumber: 88,
        symbol: "Ra",
        name: "Radium",
        electrons: "2, 8, 18, 32, 18, 8, 2",
        atomicWeight: 226,
        config: "[Rn] 7s¹",
        group: 2,
        period: 7,
        category: "alkaline-earth"
    },
    {
        atomicNumber: 89,
        symbol: "Ac",
        name: "Actinides",
        electrons: "2, 8, 18",
        atomicWeight: 227,
        config: "[Rn] 6d² 7s¹",
        group: 3,
        period: 7,
        category: "actinide"
    },
    {
        atomicNumber: 90,
        symbol: "Th",
        name: "Thorium",
        electrons: "90",
        atomicWeight: 232,
        config: "[Rn] 6d² 7s²",
        group: 3,
        period: 10,
        category: "actinide"
    },
    {
        atomicNumber: 91,
        symbol: "Pa",
        name: "Protactinium",
        electrons: "2, 8, 18, 32, 20, 9, 2",
        atomicWeight: 231.03588,
        config: "[Rn] 5f² 6d¹ 7s²",
        group: 4,
        period: 10,
        category: "actinide"
    },
    {
        atomicNumber: 92,
        symbol: "U",
        name: "Uranium",
        electrons: "2, 8, 18, 32, 21, 9, 2",
        atomicWeight: 238.02891,
        config: "[Rn] 5f³ 6d¹ 7s²",
        group: 5,
        period: 10,
        category: "actinide"
    },
    {
        atomicNumber: 93,
        symbol: "Np",
        name: "Neptunium",
        electrons: "2, 8, 18, 32, 22, 9, 2",
        atomicWeight: 237,
        config: "[Rn] 5f⁴ 6d¹ 7s²",
        group: 6,
        period: 10,
        category: "actinide"
    },
    {
        atomicNumber: 94,
        symbol: "Pu",
        name: "Plutonium",
        electrons: "2, 8, 18, 32, 24, 8, 2",
        atomicWeight: 244,
        config: "[Rn] 5f⁶ 7s²",
        group: 7,
        period: 10,
        category: "actinide"
    },
    {
        atomicNumber: 95,
        symbol: "Am",
        name: "Americium",
        electrons: "2, 8, 18, 32, 25, 8, 2",
        atomicWeight: 243,
        config: "[Rn] 5f⁷ 7s²",
        group: 8,
        period: 10,
        category: "actinide"
    },
    {
        atomicNumber: 96,
        symbol: "Cm",
        name: "Curium",
        electrons: "2, 8, 18, 32, 25, 9, 2",
        atomicWeight: 247,
        config: "[Rn] 5f⁷ 6d¹ 7s²",
        group: 9,
        period: 10,
        category: "actinide"
    },
    {
        atomicNumber: 97,
        symbol: "Bk",
        name: "Berkelium",
        electrons: "2, 8, 18, 32, 27, 8, 2",
        atomicWeight: 247,
        config: "[Rn] 5f⁹ 7s²",
        group: 10,
        period: 10,
        category: "actinide"
    },
    {
        atomicNumber: 98,
        symbol: "Cf",
        name: "Californium",
        electrons: "2, 8, 18, 32, 28, 8, 2",
        atomicWeight: 251,
        config: "[Rn] 5f¹⁰ 7s²",
        group: 11,
        period: 10,
        category: "actinide"
    },
    {
        atomicNumber: 99,
        symbol: "Es",
        name: "Einsteinium",
        electrons: "2, 8, 18, 32, 29, 8, 2",
        atomicWeight: 252,
        config: "[Rn] 5f¹¹ 7s²",
        group: 12,
        period: 10,
        category: "actinide"
    },
    {
        atomicNumber: 100,
        symbol: "Fm",
        name: "Fermium",
        electrons: "2, 8, 18, 32, 30, 8, 2",
        atomicWeight: 257,
        config: "[Rn] 5f¹² 7s²",
        group: 13,
        period: 10,
        category: "actinide"
    },
    {
        atomicNumber: 101,
        symbol: "Md",
        name: "Mendelevium",
        electrons: "2, 8, 18, 32, 31, 8, 2",
        atomicWeight: 258,
        config: "[Rn] 5f¹³ 7s²",
        group: 14,
        period: 10,
        category: "actinide"
    },
    {
        atomicNumber: 102,
        symbol: "No",
        name: "Nobelium",
        electrons: "2, 8, 18, 32, 32, 8, 2",
        atomicWeight: 259,
        config: "[Rn] 5f¹⁴ 7s²",
        group: 15,
        period: 10,
        category: "actinide"
    },
    {
        atomicNumber: 103,
        symbol: "Lr",
        name: "Lawrencium",
        electrons: "2, 8, 18, 32, 32, 8, 3",
        atomicWeight: 266,
        config: "[Rn] 5f¹⁴ 7s² 7p¹",
        group: 16,
        period: 10,
        category: "actinide"
    },
    {
        atomicNumber: 104,
        symbol: "Rf",
        name: "Rutherfordium",
        electrons: "8, 18, 32, 32, 10, 2",
        atomicWeight: 267,
        config: "[Rn] 5f¹⁴6d²7s²",
        group: 4,
        period: 7,
        category: "transition"
    },
    {
        atomicNumber: 105,
        symbol: "Db",
        name: "Dubnium",
        electrons: "8, 18, 32, 32, 11, 2",
        atomicWeight: 268,
        config: "[Rn] 5f¹⁴6d³7s²",
        group: 5,
        period: 7,
        category: "transition"
    },
    {
        atomicNumber: 106,
        symbol: "Sg",
        name: "Seaborgium",
        electrons: "8, 18, 32, 32, 12, 2",
        atomicWeight: 271,
        config: "[Rn] 5f¹⁴6d⁴7s²",
        group: 6,
        period: 7,
        category: "transition"
    },
    {
        atomicNumber: 107,
        symbol: "Bh",
        name: "Bohrium",
        electrons: "2, 8, 18, 32, 32, 13, 2",
        atomicWeight: 270,
        config: "[Rn] 5f¹⁴ 6d⁵ 7s²",
        group: 7,
        period: 7,
        category: "transition"
    },
    {
        atomicNumber: 108,
        symbol: "Hs",
        name: "Hassium",
        electrons: "2, 8, 18, 32, 32, 14, 2",
        atomicWeight: 277,
        config: "[Rn] 5f¹⁴ 6d⁶ 7s²",
        group: 8,
        period: 7,
        category: "transition"
    },
    {
        atomicNumber: 109,
        symbol: "Mt",
        name: "Meitnerium",
        electrons: "2, 8, 18, 32, 32, 15, 2",
        atomicWeight: 278,
        config: "[Rn] 5f¹⁴ 6d⁷ 7s²",
        group: 9,
        period: 7,
        category: "transition"
    },
    {
        atomicNumber: 110,
        symbol: "Ds",
        name: "Darmstadtium",
        electrons: "2, 8, 18, 32, 32, 17, 1",
        atomicWeight: 281,
        config: "[Rn] 5f¹⁴ 6d⁹ 7s¹",
        group: 10,
        period: 7,
        category: "transition"
    },
    {
        atomicNumber: 111,
        symbol: "Rg",
        name: "Roentgenium",
        electrons: "2, 8, 18, 32, 32, 18, 1",
        atomicWeight: 282,
        config: "[Rn] 5f¹⁴ 6d¹⁰ 7s¹",
        group: 11,
        period: 7,
        category: "transition"
    },
    {
        atomicNumber: 112,
        symbol: "Cn",
        name: "Copernicium",
        electrons: "2, 8, 18, 32, 32, 18, 2",
        atomicWeight: 285,
        config: "[Rn] 5f¹⁴ 6d¹⁰ 7s²",
        group: 12,
        period: 7,
        category: "transition"
    },
    {
        atomicNumber: 113,
        symbol: "Nh",
        name: "Nihonium",
        electrons: "2, 8, 18, 32, 32, 18, 3",
        atomicWeight: 286,
        config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹",
        group: 13,
        period: 7,
        category: "post-transition"
    },
    {
        atomicNumber: 114,
        symbol: "Fl",
        name: "Flerovium",
        electrons: "2, 8, 18, 32, 32, 18, 4",
        atomicWeight: 289,
        config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²",
        group: 14,
        period: 7,
        category: "post-transition"
    },
    {
        atomicNumber: 115,
        symbol: "Mc",
        name: "Moscovium",
        electrons: "2, 8, 18, 32, 32, 18, 5",
        atomicWeight: 290,
        config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³",
        group: 15,
        period: 7,
        category: "post-transition"
    },
    {
        atomicNumber: 116,
        symbol: "Lv",
        name: "Livermorium",
        electrons: "2, 8, 18, 32, 32, 18, 6",
        atomicWeight: 293,
        config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴",
        group: 16,
        period: 7,
        category: "post-transition"
    },
    {
        atomicNumber: 117,
        symbol: "Ts",
        name: "Tennessine",
        electrons: "2, 8, 18, 32, 32, 18, 7",
        atomicWeight: 294,
        config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵",
        group: 17,
        period: 7,
        category: "halogen"
    },
    {
        atomicNumber: 118,
        symbol: "Og",
        name: "Oganesson",
        electrons: "2, 8, 18, 32, 32, 18, 8",
        atomicWeight: 294,
        config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶",
        group: 18,
        period: 7,
        category: "noble-gas"
    },
    {
        atomicNumber: 118,
        symbol: "Og",
        name: "Oganesson",
        electrons: "2, 8, 18, 32, 32, 18, 8",
        atomicWeight: 294,
        config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶",
        group: 18,
        period: 7,
        category: "noble-gas"
    }

];

const tableContainer = document.getElementById("periodic-table");

elements.forEach((elementData) => {
    const elemDiv = elementCreator(elementData);
    tableContainer.appendChild(elemDiv);
});