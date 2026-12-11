const checkboxes = document.querySelectorAll(
    '.accessibility-checklist input[type="checkbox"]'
);

const progress = document.getElementById("checklist-progress");
const resetButton = document.getElementById("reset-checklist");
const saveStatus = document.getElementById("save-status");

const storageKey = "accessibleByDesignChecklist";

// Count the checked boxes and update the progress message.
function updateProgress() {
    let completed = 0;

    checkboxes.forEach(function (checkbox) {
        if (checkbox.checked) {
            completed++;
        }
    });

    progress.textContent =
        completed + " of " + checkboxes.length + " checks completed.";
}

// Save each checkbox's ID and checked state.
function saveChecklist() {
    const selections = {};

    checkboxes.forEach(function (checkbox) {
        selections[checkbox.id] = checkbox.checked;
    });

    try {
        localStorage.setItem(storageKey, JSON.stringify(selections));

        saveStatus.textContent =
            "Your selections are saved in this browser.";
    } catch (error) {
        saveStatus.textContent =
            "Your selections could not be saved in this browser.";
    }
}

// Restore previously saved selections.
function loadChecklist() {
    try {
        const savedSelections =
            JSON.parse(localStorage.getItem(storageKey)) || {};

        checkboxes.forEach(function (checkbox) {
            checkbox.checked = savedSelections[checkbox.id] === true;
        });
    } catch (error) {
        saveStatus.textContent =
            "Saved selections are unavailable. You can still use the checklist.";
    }
}

// Update and save whenever a checkbox changes.
checkboxes.forEach(function (checkbox) {
    checkbox.addEventListener("change", function () {
        updateProgress();
        saveChecklist();
    });
});

// Clear every checkbox and save the cleared selections.
resetButton.addEventListener("click", function () {
    checkboxes.forEach(function (checkbox) {
        checkbox.checked = false;
    });

    updateProgress();
    saveChecklist();
});

// Set up the checklist when the page opens.
loadChecklist();
updateProgress();