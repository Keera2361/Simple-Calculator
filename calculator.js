const displayElement = document.getElementById('display');
const historyElement = document.getElementById('history');
const keysContainer = document.querySelector('.keys');

let input = '';
let shouldResetDisplay = false;

const operators = ['+', '-', '*', '/'];

function updateScreen() {
    displayElement.textContent = input === '' ? '0' : input;
    historyElement.textContent = input;
}

function appendNumber(value) {
    if (shouldResetDisplay) {
        input = '';
        shouldResetDisplay = false;
    }

    if (value === '00') {
        if (input === '' || input === '0') {
            input = '0';
            return;
        }
        input += '00';
        return;
    }

    if (input === '0' && value !== '.') {
        input = value;
        return;
    }

    input += value;
}

function appendDecimal() {
    const parts = input.split(/([+\-*/])/);
    const current = parts[parts.length - 1];

    if (shouldResetDisplay) {
        input = '0.';
        shouldResetDisplay = false;
        return;
    }

    if (!current.includes('.')) {
        input += current === '' ? '0.' : '.';
    }
}

function appendOperator(operator) {
    if (input === '') {
        if (operator === '-') {
            input = '-';
        }
        return;
    }

    if (operators.includes(input.slice(-1))) {
        input = input.slice(0, -1) + operator;
    } else {
        input += operator;
    }
    shouldResetDisplay = false;
}

function clearCalculator() {
    input = '';
    shouldResetDisplay = false;
}

function backspace() {
    if (shouldResetDisplay) {
        clearCalculator();
        updateScreen();
        return;
    }

    input = input.slice(0, -1);
}

function applyPercent() {
    if (input === '') return;

    const lastNumberMatch = input.match(/(\d+\.?\d*)$/);
    if (!lastNumberMatch) return;

    const number = parseFloat(lastNumberMatch[0]);
    const percentValue = number / 100;
    input = input.slice(0, -lastNumberMatch[0].length) + percentValue;
}

function calculateResult() {
    if (input === '') return;

    let expression = input;
    if (operators.includes(expression.slice(-1))) {
        expression = expression.slice(0, -1);
    }

    try {
        const result = Function(`"use strict"; return (${expression})`)();
        input = Number.isFinite(result) ? String(result) : '0';
        shouldResetDisplay = true;
    } catch (error) {
        input = 'Error';
        shouldResetDisplay = true;
    }
}

keysContainer.addEventListener('click', event => {
    const target = event.target;
    if (!target.matches('button')) return;

    const value = target.dataset.value;
    const action = target.dataset.action;

    if (action === 'clear') {
        clearCalculator();
    } else if (action === 'backspace') {
        backspace();
    } else if (action === 'percent') {
        applyPercent();
    } else if (action === 'calculate') {
        calculateResult();
    } else if (value) {
        if (operators.includes(value)) {
            appendOperator(value);
        } else if (value === '.') {
            appendDecimal();
        } else {
            appendNumber(value);
        }
    }

    updateScreen();
});

updateScreen();

