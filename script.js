
// Select form elements
const signupForm = document.querySelector("#signupForm");
const fullNameInput = document.querySelector("#fullName");
const emailInput = document.querySelector("#email");
const ageInput = document.querySelector("#age");
const trackSelect = document.querySelector("#track");
const termsCheckbox = document.querySelector("#terms");
const messageBox = document.querySelector("#message");

// Select participant list elements
const participantList = document.querySelector("#participantList");
const participantCount = document.querySelector("#participantCount");
const searchInput = document.querySelector("#searchInput");
const filterTrack = document.querySelector("#filterTrack");

// Select statistics elements
const statTotal = document.querySelector("#statTotal");
const statFrontend = document.querySelector("#statFrontend");
const statAverageAge = document.querySelector("#statAverageAge");
const statPopularTrack = document.querySelector("#statPopularTrack");

// Load saved participants
let participants = loadParticipants();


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

    saveParticipants();
    renderParticipants();
    updateStatistics();
    showSuccessMessage(participant);
    clearForm();
});


// Search participants while typing
searchInput.addEventListener("input", function () {
    renderParticipants();
});


// Filter participants by workshop track
filterTrack.addEventListener("change", function () {
    renderParticipants();
});


// Read form values
function getFormData() {
    return {
        fullName: fullNameInput.value.trim(),
        email: emailInput.value.trim(),
        age: Number(ageInput.value),
        track: trackSelect.value,
        termsAccepted: termsCheckbox.checked
    };
}


// Validate form data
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


// Validate email structure
function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);
}


// Create participant object
function createParticipant(formData) {
    return {
        id: Date.now(),
        fullName: formData.fullName,
        email: formData.email,
        age: formData.age,
        track: formData.track
    };
}


// Display participants
function renderParticipants() {
    participantList.innerHTML = "";

    const searchText = searchInput.value.trim().toLowerCase();
    const selectedTrack = filterTrack.value;

    const visibleParticipants = participants.filter(function (participant) {
        const matchesSearch =
            participant.fullName.toLowerCase().includes(searchText) ||
            participant.email.toLowerCase().includes(searchText);

        const matchesTrack =
            selectedTrack === "All" ||
            participant.track === selectedTrack;

        return matchesSearch && matchesTrack;
    });

    if (visibleParticipants.length === 0) {
        const emptyMessage = document.createElement("li");

        emptyMessage.className = "empty-list-message";

        if (participants.length === 0) {
            emptyMessage.textContent =
                "No participants have registered yet.";
        } else {
            emptyMessage.textContent =
                "No participants match the search or filter.";
        }

        participantList.appendChild(emptyMessage);
    } else {
        visibleParticipants.forEach(function (participant) {
            const listItem = document.createElement("li");
            const participantInfo = document.createElement("div");
            const participantName = document.createElement("span");
            const participantDetails = document.createElement("span");
            const deleteButton = document.createElement("button");

            listItem.className = "participant-item";
            participantInfo.className = "participant-info";
            participantName.className = "participant-name";
            deleteButton.className = "delete-btn";

            participantName.textContent = participant.fullName;

            participantDetails.textContent =
                `${participant.email} | Age: ${participant.age} | Track: ${participant.track}`;

            deleteButton.textContent = "Delete";
            deleteButton.type = "button";

            deleteButton.addEventListener("click", function () {
                deleteParticipant(participant.id);
            });

            participantInfo.appendChild(participantName);
            participantInfo.appendChild(participantDetails);

            listItem.appendChild(participantInfo);
            listItem.appendChild(deleteButton);

            participantList.appendChild(listItem);
        });
    }

    participantCount.textContent =
        `Total participants: ${participants.length}`;
}


// Delete participant
function deleteParticipant(participantId) {
    const participantIndex = participants.findIndex(
        function (participant) {
            return participant.id === participantId;
        }
    );

    if (participantIndex !== -1) {
        participants.splice(participantIndex, 1);
    }

    saveParticipants();
    renderParticipants();
    updateStatistics();
}


// Save participants in localStorage
function saveParticipants() {
    localStorage.setItem(
        "workshopParticipants",
        JSON.stringify(participants)
    );
}


// Load participants from localStorage
function loadParticipants() {
    const savedParticipants =
        localStorage.getItem("workshopParticipants");

    if (savedParticipants === null) {
        return [];
    }

    try {
        const parsedParticipants = JSON.parse(savedParticipants);

        if (Array.isArray(parsedParticipants)) {
            return parsedParticipants;
        }

        return [];
    } catch (error) {
        return [];
    }
}


// Update workshop statistics
function updateStatistics() {
    statTotal.textContent = participants.length;

    const frontendParticipants = participants.filter(
        function (participant) {
            return participant.track === "Frontend";
        }
    );

    statFrontend.textContent = frontendParticipants.length;

    if (participants.length === 0) {
        statAverageAge.textContent = "0";
        statPopularTrack.textContent = "None";
        return;
    }

    const totalAge = participants.reduce(
        function (sum, participant) {
            return sum + participant.age;
        },
        0
    );

    const averageAge = totalAge / participants.length;

    statAverageAge.textContent = averageAge.toFixed(1);
    statPopularTrack.textContent = findMostPopularTrack();
}


// Find the most popular workshop track
function findMostPopularTrack() {
    const trackCounts = {};

    participants.forEach(function (participant) {
        if (trackCounts[participant.track]) {
            trackCounts[participant.track]++;
        } else {
            trackCounts[participant.track] = 1;
        }
    });

    let mostPopularTrack = "None";
    let highestCount = 0;

    Object.keys(trackCounts).forEach(function (track) {
        if (trackCounts[track] > highestCount) {
            highestCount = trackCounts[track];
            mostPopularTrack = track;
        }
    });

    return mostPopularTrack;
}


// Clear form after successful registration
function clearForm() {
    signupForm.reset();
    fullNameInput.focus();
}


// Display validation errors
function showErrorMessage(errors) {
    messageBox.className = "message error";
    messageBox.textContent = errors.join("\n");
}


// Display success message
function showSuccessMessage(participant) {
    messageBox.className = "message success";

    messageBox.textContent =
        `${participant.fullName} has been signed up for the workshop.\n` +
        `Email: ${participant.email}\n` +
        `Track: ${participant.track}\n` +
        `Age: ${participant.age}`;
}


// Initial page rendering
renderParticipants();
updateStatistics();