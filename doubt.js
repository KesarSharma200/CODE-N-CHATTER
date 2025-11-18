
// doubt.js

// Select elements
const doubtForm = document.getElementById("doubtForm");
const doubtInput = document.getElementById("doubtInput");
const doubtList = document.getElementById("doubtList");

// Load existing doubts from localStorage
let doubts = JSON.parse(localStorage.getItem("doubts")) || [];

// Function to render doubts
function renderDoubts() {
    doubtList.innerHTML = ""; // Clear old list
    doubts.forEach((doubt, index) => {
        const li = document.createElement("li");
        li.className = "doubt-item";

        li.innerHTML = `
            <p><strong>Q:</strong> ${doubt.text}</p>
            <p class="answer"><strong>A:</strong> ${doubt.answer || "No answer yet"}</p>
            <button onclick="deleteDoubt(${index})">🗑️ Delete</button>
            <button onclick="addAnswer(${index})">💬 Add Answer</button>
        `;

        doubtList.appendChild(li);
    });
}

// Function to add doubt
doubtForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const newDoubt = doubtInput.value.trim();

    if (newDoubt === "") return;

    doubts.push({ text: newDoubt, answer: "" });
    localStorage.setItem("doubts", JSON.stringify(doubts));
    doubtInput.value = "";
    renderDoubts();
});

// Function to delete doubt
function deleteDoubt(index) {
    doubts.splice(index, 1);
    localStorage.setItem("doubts", JSON.stringify(doubts));
    renderDoubts();
}

// Function to add answer
function addAnswer(index) {
    const answer = prompt("Enter your an
