// Quiz answer checking
function checkAnswer(button) {
    const result = document.getElementById("result");
    if (button.textContent === "_name") {
        result.textContent = "✅ Correct! Variable names can start with an underscore.";
        result.style.color = "green";
    } else {
        result.textContent = "❌ Incorrect. Try again!";
        result.style.color = "red";
    }
}

// Logo upload preview
const logoInput = document.getElementById("logoInput");
const logoPreview = document.getElementById("logoPreview");

logoPreview.addEventListener("click", () => logoInput.click());

logoInput.addEventListener("change", function() {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            logoPreview.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
});
