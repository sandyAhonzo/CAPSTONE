// Typing effect for the Welcome Section
const text = "Welcome to ADJA"; // Change this text if you like
const typingElement = document.getElementById("typing-text");

let index = 0;

// Function to simulate typing
function typeText() {
    if (index < text.length) {
        typingElement.textContent += text.charAt(index);
        index++;
        setTimeout(typeText, 100);  // Adjust the speed by changing the timeout value (in ms)
    }
}

// Start typing effect when the page loads
window.onload = function() {
    typeText();
};
