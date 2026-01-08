const menu = document.getElementById("menu");
const closeButton = document.getElementById("close-mobile");
const nav = document.getElementById("nav-mobile");
const navLink = document.querySelectorAll(".nav-link");

menu.addEventListener("click", () => {
  nav.classList.add("show");
});

closeButton.addEventListener("click", () => {
  nav.classList.remove("show");
});

navLink.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("show");
  });
});


// Add 10 input fields dynamically
const inputFieldsContainer = document.getElementById('input-fields');
for (let i = 1; i <= 10; i++) {
    const input = document.createElement('input');
    input.type = 'number';
    input.placeholder = Number ${i};
    inputFieldsContainer.appendChild(input);
}

// Process numbers to determine odd/even and calculate sum
function processNumbers() {
    const inputs = document.querySelectorAll('#input-fields input');
    const resultsSection = document.getElementById('results-output');
    let numbers = [];
    let sum = 0;
    let resultsHTML = '';

    // Collect numbers and check if they are valid
    inputs.forEach(input => {
        const value = parseInt(input.value, 10);
        if (!isNaN(value)) {
            numbers.push(value);
            sum += value;
        }
    });

    // Ensure exactly 10 numbers are entered
    if (numbers.length !== 10) {
        resultsHTML = '<p class="error">Please enter exactly 10 valid integers.</p>';
        resultsSection.innerHTML = resultsHTML;
        return;
    }

    // Determine odd/even for each number
    resultsHTML += '<ul>';
    numbers.forEach((number, index) => {
        const type = number % 2 === 0 ? 'Even' : 'Odd';
        resultsHTML += <li>Number ${index + 1} (${number}): <strong>${type}</strong></li>;
    });
    resultsHTML += '</ul>';

    // Display sum
    resultsHTML += <p>Total Sum: <strong>${sum}</strong></p>;

    // Update results section
    resultsSection.innerHTML = resultsHTML;
}