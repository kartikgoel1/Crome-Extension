// background.ts

export function initializeBackground() {
    console.log("Background script initialized.");
    // Add any additional initialization logic here
}

export function listenForMessages() {
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
        console.log("Message received:", request);
        // Handle messages from other parts of the extension
        sendResponse({ status: "Message received" });
    });
}

// Call the initialization function
initializeBackground();
listenForMessages();