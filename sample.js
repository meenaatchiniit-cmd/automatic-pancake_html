// Function to calculate factorial of a number
function factorial(n) {
    if (!Number.isInteger(n) || n < 0) {
        throw new Error('Input must be a non-negative integer');
    }
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// Event handling: Add click event to button that changes background color
document.getElementById('colorButton').addEventListener('click', function() {
    document.body.style.backgroundColor = 'lightblue';
});