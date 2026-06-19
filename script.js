let analyzeBtn = document.getElementById("analyzeBtn");
let role = document.getElementById("role");
let resume = document.getElementById("resume");

let score = document.querySelector(".score");
let strength = document.getElementById("strength");
let missing = document.getElementById("missing");
let ats = document.getElementById("ats");

analyzeBtn.addEventListener("click", function () {

    if (role.value.trim() === "" || resume.value.trim() === "") {
        alert("Please fill all fields.");
        return;
    }

    analyzeBtn.disabled = true;
    analyzeBtn.innerText = "Analyzing...";

    setTimeout(() => {

        score.innerText = "85";

        strength.innerText =
            "✔ Good project descriptions\n✔ Technical skills mentioned\n✔ Education section is clear";

        missing.innerText =
            "• Spring Boot\n• REST APIs\n• Docker\n• AWS";

        ats.innerText =
            "Use action verbs, add measurable achievements and include more keywords related to the job role.";

        analyzeBtn.disabled = false;
        analyzeBtn.innerText = "Analyze Resume";

    }, 2000);

});