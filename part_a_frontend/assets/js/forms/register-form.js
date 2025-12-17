

function validateRegistrationForm(form) {
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;
    const email = form.email.value;
    const age = new Date().getFullYear() - new Date(form.birthDate.value).getFullYear();

    // 1. Έλεγχος Κωδικών
    if (password !== confirmPassword) {
        alert('Οι κωδικοί πρόσβασης δεν ταιριάζουν!');
        return false;
    }

    // 2. Έλεγχος Πολυπλοκότητας Κωδικού (π.χ., τουλάχιστον 8 χαρακτήρες)
    if (password.length < 8) {
        alert('Ο κωδικός πρέπει να έχει τουλάχιστον 8 χαρακτήρες.');
        return false;
    }

    // 3. Έλεγχος Ηλικίας (π.χ., > 18 ετών)
    if (age < 18) {
        alert('Πρέπει να είστε άνω των 18 ετών για να εγγραφείτε.');
        return false;
    }
    
    // Η HTML5 επικύρωση (required, pattern, email type) καλύπτει τα υπόλοιπα βασικά.

    return true;
}

function handleRegistrationSubmit(event) {
    event.preventDefault();
    const form = event.target;

    // Πρώτα η JavaScript επικύρωση
    if (!validateRegistrationForm(form)) {
        return;
    }

    // Συλλογή δεδομένων
    const userData = {
        name: form.fullName.value,
        email: form.email.value,
        birthDate: form.birthDate.value,
        interests: Array.from(form.querySelectorAll('input[name="interest"]:checked')).map(cb => cb.value),
        preferredLevel: form.level.value,
        newsletter: form.newsletter.checked
    };
    // Εμφάνιση Σύνοψης (αντί για αποστολή σε server)
    displaySummary(userData);

    // Προαιρετικά: Αποθήκευση στο localStorage
    localStorage.setItem('registrationData', JSON.stringify(userData));
    
    form.reset();
}

function displaySummary(data) {
    const summary = `
        <h3>Επιβεβαίωση Στοιχείων</h3>
        <p><strong>Όνομα:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Επίπεδο:</strong> ${data.preferredLevel}</p>
        <p><strong>Ενδιαφέροντα:</strong> ${data.interests.join(', ')}</p>
        <p>Τα δεδομένα σας υποβλήθηκαν με επιτυχία (τοπική επεξεργασία).</p>
    `;

    showModal(summary);
}