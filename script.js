const display = document.getElementById('display');
const formulaDisplay = document.getElementById('formula');
const historyList = document.getElementById('history-list');
const grid = document.querySelector('.grid');

const historyPanel = document.getElementById('history-panel');
const toggleHistoryBtn = document.getElementById('toggle-history');
const closeHistoryBtn = document.getElementById('close-history');
const clearHistoryBtn = document.getElementById('clear-history');

let currentVal = '0';
let prevVal = '';
let operator = null;
let resetScreen = false;

// History UI Toggles
toggleHistoryBtn.addEventListener('click', () => historyPanel.classList.add('show'));
closeHistoryBtn.addEventListener('click', () => historyPanel.classList.remove('show'));

clearHistoryBtn.addEventListener('click', () => {
    historyList.innerHTML = '';
});

// Calculator Logic
grid.addEventListener('click', (e) => {
    // Traverse up to find the button in case an inner element is clicked
    const btn = e.target.closest('.btn');
    if (!btn) return;

    const { val, op, type } = btn.dataset;

    if (val) handleNumber(val);
    if (op) handleOperator(op);
    if (type === 'clear') clear();
    if (type === 'equal') calculate();

    updateUI();
});

function handleNumber(num) {
    if (currentVal === '0' || resetScreen) {
        currentVal = num;
        resetScreen = false;
    } else {
        // Prevent typing too many numbers and breaking the UI
        if (currentVal.length < 12) {
            currentVal += num;
        }
    }
}

function handleOperator(nextOp) {
    if (operator) calculate();
    prevVal = currentVal;
    operator = nextOp;
    resetScreen = true;
    formulaDisplay.innerText = `${prevVal} ${operator}`;
}

function calculate() {
    if (!operator || resetScreen) return;
    
    const first = parseFloat(prevVal);
    const second = parseFloat(currentVal);
    let result = 0;

    switch (operator) {
        case '+': result = first + second; break;
        case '-': result = first - second; break;
        case '*': result = first * second; break;
        case '/': result = second === 0 ? 'Error' : first / second; break;
    }

    // Round long decimals to prevent UI breakage
    if (typeof result === 'number' && !Number.isInteger(result)) {
        result = parseFloat(result.toFixed(8));
    }

    addToHistory(`${first} ${operator} ${second} = ${result}`);

    formulaDisplay.innerText = `${first} ${operator} ${second} =`;
    currentVal = String(result);
    operator = null;
    resetScreen = true;
}

function addToHistory(entry) {
    const li = document.createElement('li');
    li.innerText = entry;
    historyList.prepend(li);
}

function clear() {
    currentVal = '0';
    prevVal = '';
    operator = null;
    formulaDisplay.innerText = '';
}

function updateUI() {
    display.innerText = currentVal;
    
    // Dynamically shrink text based on length so it fits the mobile screen
    if (currentVal.length > 9) {
        display.style.fontSize = "2rem";
    } else if (currentVal.length > 6) {
        display.style.fontSize = "3rem";
    } else {
        display.style.fontSize = "4.5rem"; // Default size
    }
}