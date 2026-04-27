    function add() {
        let num1 = parseFloat(document.getElementById('num1').value);
        let num2 = parseFloat(document.getElementById('num2').value);
        let result = num1 + num2;
        document.getElementById('result').textContent = `Result: ${result}`;
    }
    function subtract() {
        let num1 = parseFloat(document.getElementById('num1').value);
        let num2 = parseFloat(document.getElementById('num2').value);
        let result = num1 - num2;
        document.getElementById('result').textContent = `Result: ${result}`;
    }
    function multiply() {
        let num1 = parseFloat(document.getElementById('num1').value);
        let num2 = parseFloat(document.getElementById('num2').value);
        let result = num1 * num2;
        document.getElementById('result').textContent = `Result: ${result}`;
    }
    function del() {
        document.getElementById('num1').value = '';
        document.getElementById('num2').value = '';
        document.getElementById('result').textContent = '';
    }