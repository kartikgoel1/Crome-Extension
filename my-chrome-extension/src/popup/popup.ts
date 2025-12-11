// This file contains the logic for the popup. It exports functions to handle user interactions and update the popup's content dynamically.

document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('myButton');
    const output = document.getElementById('output');

    if (button) {
        button.addEventListener('click', () => {
            output.textContent = 'Button clicked!';
        });
    }
});