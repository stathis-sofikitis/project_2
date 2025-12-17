
document.addEventListener('DOMContentLoaded', () => {
    
    // Εισαγωγή: Αρχικοποίηση Μενού
    if (typeof initializeMobileMenu === 'function') {
        initializeMobileMenu();
    }

    // 1. Λογική για την Αρχική Σελίδα (index.html)
    if (document.body.id === 'home-page') {
        loadHomePageContent();
    }
    
    // 2. Λογική για τη Σελίδα Εγγραφής (register.html)
    const registrationForm = document.getElementById('registration-form');
    if (registrationForm) {
        // Υποθέτουμε ότι το handleRegistrationSubmit είναι διαθέσιμο από το register-form.js
        registrationForm.addEventListener('submit', handleRegistrationSubmit);
    }
    
    // 3. Λογική για τη Σελίδα Μαθημάτων (courses.html) - Εφαρμογή Φίλτρων
    const coursesPage = document.getElementById('courses-page');
    if (coursesPage) {
        loadCoursesPage();
    }
    const currentPath = window.location.pathname;
    if (currentPath.includes('books.html')) {
        loadBooksPage(); // Νέα κλήση
    }

    if (currentPath.includes('content-details.html')) {
        loadContentDetailsPage(); // Νέα κλήση
    }
});

function createMediaCard(item) {
    const article = document.createElement('article');
    article.classList.add('media-card', 'course-card'); 
    article.innerHTML = `
        <img class="card-image" src="assets/img/thumbnails/${item.image || 'default.jpg'}" alt="${item.title}" loading="lazy">
        <h4>${item.title}</h4>
        <p class="category">${item.category.toUpperCase()} | ${item.type.toUpperCase()}</p>
        <p>${item.description.substring(0, 80)}...</p>
        <div class="meta">
            <span>Αξιολόγηση: ${item.rating} ⭐</span>
            <span>Συγγραφέας/Κανάλι: ${item.author}</span>
        </div>
        <button onclick="showContentDetailsModal('${item.id}')" class="button-primary small">Λεπτομέρειες</button>
    `;
    return article;
}
function createCourseCard(course) {
    const article = document.createElement('article');
    article.classList.add('course-card');
    article.innerHTML = `
        <img src="assets/img/thumbnails/${course.image}" alt="${course.title}" loading="lazy">
        <h4>${course.title}</h4>
        <p class="category">${course.category.toUpperCase()}</p>
        <p>${course.description.substring(0, 80)}...</p>
        <div class="meta">
            <span>Επίπεδο: ${course.level} (${course.difficulty}/3)</span>
            <span>Διάρκεια: ${course.duration}</span>
        </div>
        <a href="course-details.html?id=${course.id}" class="button-primary small">Λεπτομέρειες</a>
    `;
    return article;
}

// Χρησιμοποιείται στην index.html
function loadHomePageContent() {
    const categoryList = document.querySelector('#categories .category-grid');
    const featuredList = document.getElementById('featured-items-list');
    
    // Φόρτωση Κατηγοριών (ίδια λογική)
    categories.forEach(cat => { /* ... (λογική φόρτωσης κατηγοριών) ... */ });

    // Δυναμική Φόρτωση Προτεινόμενου Περιεχομένου (Μαθήματα & Βιβλία)
    // Παράδειγμα: 2 Μαθήματα + 2 Βιβλία
    const featuredCourses = coursesData.slice(0, 2);
    const featuredBooks = booksData.slice(0, 2);

    featuredCourses.forEach(course => {
        featuredList.appendChild(createCourseCard(course));
    });
    featuredBooks.forEach(book => {
        featuredList.appendChild(createMediaCard(book));
    });
}
// assets/js/app.js

// ... (Οι συναρτήσεις createCourseCard, loadHomePageContent παραμένουν ως έχουν) ...
function loadBooksPage() {
    const categoryFilter = document.getElementById('books-category-filter');
    const typeFilter = document.getElementById('media-type-filter');
    const mediaContainer = document.getElementById('media-listing');

    if (!mediaContainer) {
        console.error("ΣΦΑΛΜΑ: Δεν βρέθηκε το 'media-listing' container. Ελέγξτε το ID στη books.html.");
        return;
    }

    // [Λογική για Γέμισμα Κατηγοριών]...

    const applyBooksFilters = () => {
        const catFilter = categoryFilter ? categoryFilter.value : 'all';
        const typeFilterVal = typeFilter ? typeFilter.value : 'all';
        renderMedia(catFilter, typeFilterVal, mediaContainer);
    };

    if (categoryFilter) categoryFilter.addEventListener('change', applyBooksFilters);
    if (typeFilter) typeFilter.addEventListener('change', applyBooksFilters);

    // Αρχική φόρτωση όλων των βιβλίων
    renderMedia('all', 'all', mediaContainer); 
}

    const applyBooksFilters = () => {
        const catFilter = categoryFilter ? categoryFilter.value : 'all';
        const typeFilterVal = typeFilter ? typeFilter.value : 'all';
        renderMedia(catFilter, typeFilterVal, mediaContainer);
    };

    if (categoryFilter) categoryFilter.addEventListener('change', applyBooksFilters);
    if (typeFilter) typeFilter.addEventListener('change', applyBooksFilters);

    renderMedia('all', 'all', mediaContainer);


function renderMedia(categoryFilter, typeFilter, container) {
    container.innerHTML = '';
    let filteredList = booksData;

    if (categoryFilter !== 'all') {
        filteredList = filteredList.filter(item => item.category === categoryFilter);
    }
    if (typeFilter !== 'all') {
        filteredList = filteredList.filter(item => item.type === typeFilter);
    }
    if (filteredList.length === 0) {
         container.innerHTML = '<p class="no-results">Δεν βρέθηκαν βιβλία/βίντεο με τα επιλεγμένα κριτήρια.</p>';
         return;
    }

    filteredList.forEach(item => {
        container.appendChild(createMediaCard(item));
    });
}

// ΝΕΑ ΣΥΝΑΡΤΗΣΗ: Φόρτωση Σελίδας Λεπτομερειών
function loadContentDetailsPage() {
    // 1. Λήψη του ID από το URL: ?id=c1
    const urlParams = new URLSearchParams(window.location.search);
    const contentId = urlParams.get('id');

    if (!contentId) {
        document.getElementById('details-page').innerHTML = '<h2>Σφάλμα: Δεν βρέθηκε αναγνωριστικό περιεχομένου.</h2>';
        return;
    }

    // 2. Εύρεση περιεχομένου (αναζήτηση σε Μαθήματα και Βιβλία/Βίντεο)
    const item = allContent.find(i => i.id === contentId);

    if (!item) {
        document.getElementById('details-page').innerHTML = `<h2>Σφάλμα: Το περιεχόμενο με ID ${contentId} δεν βρέθηκε.</h2>`;
        return;
    }

    // 3. Γέμισμα της σελίδας
    document.getElementById('content-hero').innerHTML = `
        <img src="assets/img/thumbnails/${item.image}" alt="${item.title}" style="max-width: 300px; float: right; margin-left: 20px;">
        <h1>${item.title}</h1>
        <p class="category">${item.category.toUpperCase()} | ${item.type ? item.type.toUpperCase() : 'ΜΑΘΗΜΑ'}</p>
        <p>${item.description}</p>
        <a href="#" class="button-primary">Έναρξη / Μελέτη</a>
    `;

    document.getElementById('info-box').innerHTML = `
        <h3>Στοιχεία</h3>
        <p><strong>Τύπος:</strong> ${item.type || 'Μάθημα'}</p>
        <p><strong>Κατηγορία:</strong> ${item.category}</p>
        ${item.author ? `<p><strong>Συγγραφέας:</strong> ${item.author}</p>` : ''}
        ${item.duration ? `<p><strong>Διάρκεια:</strong> ${item.duration}</p>` : ''}
        ${item.level ? `<p><strong>Επίπεδο:</strong> ${item.level}</p>` : ''}
        <p><strong>Αξιολόγηση:</strong> ${item.rating || 'N/A'}</p>
    `;
    
    // Προσθήκη επιπλέον κειμένου περιγραφής (για ρεαλισμό)
    document.getElementById('main-description').innerHTML = `
        <h3>Αναλυτική Περιγραφή</h3>
        <p>Αυτό το περιεχόμενο εμβαθύνει στις έννοιες του ${item.title} και είναι ιδανικό για όσους αναζητούν γνώσεις στο ${item.category}.</p>
        <p>Θα καλύψετε όλα τα βασικά και προχωρημένα θέματα, με πρακτικές ασκήσεις (μόνο αν είναι μάθημα).</p>
    `;
}
function loadCoursesPage() {
    const filterSelect = document.getElementById('category-filter');
    const coursesContainer = document.getElementById('courses-listing');
    const levelFilterSelect = document.getElementById('level-filter');
    
    // 1. Γέμισμα των φίλτρων (Κατηγορίες)
    if (filterSelect) {
        // Καθαρίζουμε και προσθέτουμε την επιλογή "Όλες"
        filterSelect.innerHTML = '<option value="all">Όλες οι Κατηγορίες</option>'; 
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat.name.toLowerCase();
            option.textContent = cat.name;
            filterSelect.appendChild(option);
        });
    }

    // 2. Γέμισμα των φίλτρων (Επίπεδο)
    const levels = ['αρχάριο', 'μεσαίο', 'προχωρημένο'];
    if (levelFilterSelect) {
        levelFilterSelect.innerHTML = '<option value="all">Όλα τα Επίπεδα</option>';
        levels.forEach(level => {
             levelFilterSelect.innerHTML += `<option value="${level}">${level.charAt(0).toUpperCase() + level.slice(1)}</option>`;
        });
    }

    // 3. Σύνδεση Event Listeners για Φιλτράρισμα
    const applyFilters = () => {
        const selectedCategory = filterSelect ? filterSelect.value : 'all';
        const selectedLevel = levelFilterSelect ? levelFilterSelect.value : 'all';
        renderCourses(selectedCategory, selectedLevel, coursesContainer);
    };

    if (filterSelect) {
        filterSelect.addEventListener('change', applyFilters);
    }
    if (levelFilterSelect) {
        levelFilterSelect.addEventListener('change', applyFilters);
    }
    
    // 4. Αρχική φόρτωση όλων των μαθημάτων
    renderCourses('all', 'all', coursesContainer);
}


function renderCourses(categoryFilter, levelFilter, container) {
    container.innerHTML = ''; // Καθαρισμός λίστας
    let filteredList = coursesData;

    // Φιλτράρισμα ανά Κατηγορία
    if (categoryFilter !== 'all') {
        filteredList = filteredList.filter(course => course.category === categoryFilter);
    }
    
    // Φιλτράρισμα ανά Επίπεδο
    if (levelFilter !== 'all') {
        filteredList = filteredList.filter(course => course.level === levelFilter);
    }

    if (filteredList.length === 0) {
        container.innerHTML = '<p class="no-results">Δεν βρέθηκαν μαθήματα με τα επιλεγμένα κριτήρια.</p>';
        return;
    }

    filteredList.forEach(course => {
        container.appendChild(createCourseCard(course));
    });
}
