const units = {
    length: {
        Meter: 1, Kilometer: 0.001, Mile: 0.000621371, Yard: 1.09361, Foot: 3.28084
    },
    weight: {
        Gram: 1, Kilogram: 0.001, Pound: 0.00220462, Ounce: 0.035274
    },
    temperature: 'temp'
};

let currentCat = 'length';

const fromVal = document.getElementById('fromVal');
const toVal = document.getElementById('toVal');
const fromUnit = document.getElementById('fromUnit');
const toUnit = document.getElementById('toUnit');
const swapBtn = document.getElementById('swapBtn');
const historyList = document.getElementById('historyList');

const btnLength = document.getElementById('btnLength');
const btnWeight = document.getElementById('btnWeight');
const btnTemp = document.getElementById('btnTemp');

document.addEventListener('DOMContentLoaded', () => {
    populateUnits();
    fromVal.addEventListener('input', calculate);
    fromUnit.addEventListener('change', calculate);
    toUnit.addEventListener('change', calculate);
    swapBtn.addEventListener('click', swapUnits);

    btnLength.addEventListener('click', () => changeCategory('length', btnLength));
    btnWeight.addEventListener('click', () => changeCategory('weight', btnWeight));
    btnTemp.addEventListener('click', () => changeCategory('temperature', btnTemp));
});

function changeCategory(cat, btn) {
    currentCat = cat;
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    populateUnits();
}

function populateUnits() {
    fromUnit.innerHTML = '';
    toUnit.innerHTML = '';
    if (currentCat === 'temperature') {
        ['Celsius', 'Fahrenheit', 'Kelvin'].forEach(u => {
            fromUnit.innerHTML += `<option value="\${u}">\${u}</option>`;
            toUnit.innerHTML += `<option value="\${u}">\${u}</option>`;
        });
        toUnit.value = 'Fahrenheit';
    } else {
        Object.keys(units[currentCat]).forEach(u => {
            fromUnit.innerHTML += `<option value="\${u}">\${u}</option>`;
            toUnit.innerHTML += `<option value="\${u}">\${u}</option>`;
        });
        const keys = Object.keys(units[currentCat]);
        toUnit.value = keys[1] || keys[0];
    }
    calculate();
}

function swapUnits() {
    const temp = fromUnit.value;
    fromUnit.value = toUnit.value;
    toUnit.value = temp;
    calculate();
}

function calculate() {
    const val = parseFloat(fromVal.value);
    if (isNaN(val)) { toVal.value = ''; return; }

    const from = fromUnit.value;
    const to = toUnit.value;
    let result = 0;

    if (currentCat === 'temperature') {
        result = convertTemp(val, from, to);
    } else {
        const u = units[currentCat];
        const valInBase = val / u[from];
        result = valInBase * u[to];
    }

    toVal.value = result.toFixed(4);
    addToHistory(val, from, result, to);
}

function convertTemp(v, f, t) {
    if (f === t) return v;
    let c = v;
    if (f === 'Fahrenheit') c = (v - 32) * 5/9;
    if (f === 'Kelvin') c = v - 273.15;
    
    if (t === 'Fahrenheit') return c * 9/5 + 32;
    if (t === 'Kelvin') return c + 273.15;
    return c;
}

function addToHistory(v, f, r, t) {
    const li = document.createElement('li');
    li.className = 'list-group-item px-0 d-flex justify-content-between bg-transparent';
    li.innerHTML = `<span>\${v} \${f}</span> <i class="fa-solid fa-arrow-right-long text-amber mt-1"></i> <span>\${r.toFixed(2)} \${t}</span>`;
    
    historyList.insertBefore(li, historyList.firstChild);
    if (historyList.children.length > 4) historyList.removeChild(historyList.lastChild);
}