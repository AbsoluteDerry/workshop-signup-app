const signupForm = document.querySelector("#signupForm");
const fullNameInput = document.querySelector("#fullName");
const emailInput = document.querySelector("#email");
const ageInput = document.querySelector("#age");
const trackSelect = document.querySelector("#track");
const termsCheckbox = document.querySelector("#terms");
const messageBox = document.querySelector("#message");

const participantList = document.querySelector("#participantList");
const participantCount = document.querySelector("#participantCount");


// Store all registered participants
const participants = [];


// Handle form submission
signupForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = getFormData();
    const errors = validateForm(formData);

    if (errors.length > 0) {
        showErrorMessage(errors);
        return;
    }

    const participant = createParticipant(formData);

    participants.push(participant);

    renderParticipants();
    showSuccessMessage(participant);
    clearForm();
});


// Read all values from the form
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


// Check whether an email address is valid
function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);
}


// Create and return a participant object
function createParticipant(formData) {
    return {
        id: Date.now(),
        fullName: formData.fullName,
        email: formData.email,
        age: formData.age,
        track: formData.track
    };
}


// Display all participants on the page
function renderParticipants() {
    participantList.innerHTML = "";

    if (participants.length === 0) {
        const emptyMessage = document.createElement("li");

        emptyMessage.className = "empty-list-message";
        emptyMessage.textContent = "No participants have registered yet.";

        participantList.appendChild(emptyMessage);
    } else {
        participants.forEach(function (participant) {
            const listItem = document.createElement("li");
            const participantInfo = document.createElement("div");
            const participantName = document.createElement("span");
            const participantDetails = document.createElement("span");

            listItem.className = "participant-item";
            participantInfo.className = "participant-info";
            participantName.className = "participant-name";

            participantName.textContent = participant.fullName;

            participantDetails.textContent =
                `${participant.email} | Age: ${participant.age} | Track: ${participant.track}`;

            participantInfo.appendChild(participantName);
            participantInfo.appendChild(participantDetails);

            listItem.appendChild(participantInfo);
            participantList.appendChild(listItem);
        });
    }

    participantCount.textContent =
        `Total participants: ${participants.length}`;
}


// Clear the form after successful registration
function clearForm() {
    signupForm.reset();
    fullNameInput.focus();
}


// Display validation errors
function showErrorMessage(errors) {
    messageBox.className = "message error";
    messageBox.textContent = errors.join("\n");
}


// Display a success message
function showSuccessMessage(participant) {
    messageBox.className = "message success";

    messageBox.textContent =
        `${participant.fullName} has been signed up for the workshop.\n` +
        `Email: ${participant.email}\n` +
        `Track: ${participant.track}\n` +
        `Age: ${participant.age}`;
}


// Display the empty participant list when the page first opens
renderParticipants();