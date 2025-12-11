export function manipulateDOM() {
    // Example function to manipulate the DOM
    const element = document.createElement('div');
    element.textContent = 'Hello from the content script!';
    element.style.position = 'fixed';
    element.style.bottom = '10px';
    element.style.right = '10px';
    element.style.backgroundColor = 'white';
    element.style.border = '1px solid black';
    element.style.padding = '10px';
    document.body.appendChild(element);
}

// Call the function to manipulate the DOM when the content script is loaded
manipulateDOM();