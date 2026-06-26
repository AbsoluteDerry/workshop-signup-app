
// Select the required HTML elements
const signupForm = document.querySelector("#signupForm");
const fullNameInput = document.querySelector("#fullName");
const emailInput = document.querySelector("#email");
const ageInput = document.querySelector("#age");
const trackSelect = document.querySelector("#track");
const termsCheckbox = document.querySelector("#terms");
const messageBox = document.querySelector("#message");


// Handle form submission
signupForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = getFormData();
    const errors = validateForm(formData);

    if (errors.length > 0) {
        showErrorMessage(errors);
        return;
    }

    showSuccessMessage(formData);
});


// Read and return all form values
function getFormData() {
    return {
        fullName: fullNameInput.value.trim(),
        email: emailInput.value.trim(),
        age: Number(ageInput.value),
        track: trackSelect.value,
        termsAccepted: termsCheckbox.checked
    };
}


// Validate the form and return an array of errors
function validateForm(formData) {
    const errors = [];

    if (formData.fullName === "") {
        errors.push("Full name is required.");
    }

    if (!isValidEmail(formData.email)) {
        errors.push("Email is invalid.");
    }

    if (ageInput.value.trim() === "") {
        errors.push("Age is required.");
    } else if (formData.age <= 0) {
        errors.push("Age must be greater than 0.");
    } else if (formData.age < 18) {
        errors.push("Age must be at least 18.");
    }

    if (formData.track === "") {
        errors.push("Please select a workshop track.");
    }

    if (!formData.termsAccepted) {
        errors.push("You must accept the terms.");
    }

    return errors;
}


// Check whether an email address has a valid structure
function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);
}


// Display all validation errors
function showErrorMessage(errors) {
    messageBox.className = "message error";
    messageBox.textContent = errors.join("\n");
}


// Display a success message with the user's data
function showSuccessMessage(formData) {
    messageBox.className = "message success";

    messageBox.textContent =
        `${formData.fullName} has been signed up for the workshop.\n` +
        `Email: ${formData.email}\n` +
        `Track: ${formData.track}\n` +
        `Age: ${formData.age}`;
}
```
