const sampleText = document.getElementById("sample-text");
const largerButton = document.getElementById("larger-text");
const resetButton = document.getElementById("reset-text");

largerButton.addEventListener("click", function () {
    sampleText.style.fontSize = "1.5rem";
});

resetButton.addEventListener("click", function () {
    sampleText.style.fontSize = "1rem";
});
const themeSample = document.getElementById("theme-sample");
const lightThemeButton = document.getElementById("light-theme-button");
const darkThemeButton = document.getElementById("dark-theme-button");

darkThemeButton.addEventListener("click", function () {
    themeSample.classList.add("dark-theme");

    darkThemeButton.setAttribute("aria-pressed", "true");
    lightThemeButton.setAttribute("aria-pressed", "false");
});

lightThemeButton.addEventListener("click", function () {
    themeSample.classList.remove("dark-theme");

    lightThemeButton.setAttribute("aria-pressed", "true");
    darkThemeButton.setAttribute("aria-pressed", "false");
});

const practiceForm = document.getElementById("practice-form");
const formFeedback = document.getElementById("form-feedback");

practiceForm.addEventListener("submit", function (event) {
    event.preventDefault();

    formFeedback.textContent =
        "Practice complete! The required fields are filled in " +
        "and the email format passed the browser's check. " +
        "Nothing was sent.";
});

practiceForm.addEventListener("input", function () {
    formFeedback.textContent = "";
});