
// compiler.js

// Example: Using Judge0 API (Free Online Compiler)
// Note: Some requests may require API keys depending on usage limits.

const compileBtn = document.getElementById("compileBtn");

compileBtn.addEventListener("click", () => {
    const code = document.getElementById("codeInput").value;
    const language = document.getElementById("language").value;
    const outputDiv = document.getElementById("output");

    if (!code) {
        outputDiv.textContent = "⚠️ Please write some code first!";
        return;
    }

    outputDiv.textContent = "⏳ Compiling... Please wait.";

    // Judge0 API language mapping
    const languageIds = {
        "c": 50,        // C (GCC 9.2.0)
        "cpp": 54,      // C++ (GCC 9.2.0)
        "java": 62,     // Java (OpenJDK 13.0.1)
        "python": 71    // Python (3.8.1)
    };

    const langId = languageIds[language];

    // API Request
    fetch("https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=false&wait=true", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-rapidapi-host": "judge0-ce.p.rapidapi.com",
            "x-rapidapi-key": "YOUR_RAPIDAPI_KEY" // Replace with your API key
        },
        body: JSON.stringify({
            source_code: code,
            language_id: langId,
            stdin: ""
        })
    })
    .then(response => response.json())
