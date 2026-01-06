const displayElement = document.getElementById('result');

function display(val) {
    if (displayElement.value === '0' && val !== '.') {
        displayElement.value = val;
    } else {
        displayElement.value += val;
    }
}

function calculate() {
    try {
        let expression = displayElement.value.replace(/×/g, '*').replace(/÷/g, '/');
        let result = eval(expression);
        displayElement.value = result;
    } catch (error) {
        displayElement.value = 'Error';
    }
}

function clearScreen() {
    displayElement.value = '0';
}
