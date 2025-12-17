
document.addEventListener('DOMContentLoaded', () => {
    
    // Introduction: Mobile Menu Initialization
    if (typeof initializeMobileMenu === 'function') {
        initializeMobileMenu();
    }

    // 1. Logic for the Home Page (index.html)
    if (document.body.id === 'home-page') {
        loadHomePageContent();
    }
    
    // 2. Logic for the Registration Page (register.html)
    const registrationForm = document.getElementById('registration-form');
    if (registrationForm) {
        // Assuming handleRegistrationSubmit is available from register-form.js
        registrationForm.addEventListener('submit', handleRegistrationSubmit);
    }
    
    // 3. Logic for the Courses Page (courses.html) - Applying Filters
    const coursesPage = document.getElementById('courses-page');
    if (coursesPage) {
        loadCoursesPage();
    }
    const currentPath = window.location.pathname;
    if (currentPath.includes('books.html')) {
        loadBooksPage(); // New call
    }

    if (currentPath.includes('content-details.html')) {
        loadContentDetailsPage(); // New call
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
            <span>Rating: ${item.rating} ⭐</span>
            <span>Author/Channel: ${item.author}</span>
        </div>
        <button onclick="showContentDetailsModal('${item.id}')" class="button-primary small">Details</button>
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
            <span>Level: ${course.level} (${course.difficulty}/3)</span>
            <span>Duration: ${course.duration}</span>
        </div>
        <a href="course-details.html?id=${course.id}" class="button-primary small">Details</a>
    `;
    return article;
}

// Used in index.html
function loadHomePageContent() {
    const categoryList = document.querySelector('#categories .category-grid');
    const featuredList = document.getElementById('featured-items-list');
    
    // Loading Categories (same logic)
    categories.forEach(cat => { /* ... (category loading logic) ... */ });

    // Dynamic Loading of Featured Content (Courses & Books)
    // Example: 2 Courses + 2 Books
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

// ... (Functions createCourseCard, loadHomePageContent remain the same) ...
function loadBooksPage() {
    const categoryFilter = document.getElementById('books-category-filter');
    const typeFilter = document.getElementById('media-type-filter');
    const mediaContainer = document.getElementById('media-listing');

    if (!mediaContainer) {
        console.error("ERROR: 'media-listing' container not found. Check the ID in books.html.");
        return;
    }

    // [Logic for Populating Categories]...

    const applyBooksFilters = () => {
        const catFilter = categoryFilter ? categoryFilter.value : 'all';
        const typeFilterVal = typeFilter ? typeFilter.value : 'all';
        renderMedia(catFilter, typeFilterVal, mediaContainer);
    };

    if (categoryFilter) categoryFilter.addEventListener('change', applyBooksFilters);
    if (typeFilter) typeFilter.addEventListener('change', applyBooksFilters);

    // Initial load of all books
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
         container.innerHTML = '<p class="no-results">No books/videos found for the selected criteria.</p>';
         return;
    }

    filteredList.forEach(item => {
        container.appendChild(createMediaCard(item));
    });
}

// NEW FUNCTION: Content Details Page Loading
function loadContentDetailsPage() {
    // 1. Get ID from URL: ?id=c1
    const urlParams = new URLSearchParams(window.location.search);
    const contentId = urlParams.get('id');

    if (!contentId) {
        document.getElementById('details-page').innerHTML = '<h2>Error: Content ID not found.</h2>';
        return;
    }

    // 2. Find content (search in both Courses and Books/Videos)
    const item = allContent.find(i => i.id === contentId);

    if (!item) {
        document.getElementById('details-page').innerHTML = `<h2>Error: Content with ID ${contentId} not found.</h2>`;
        return;
    }

    // 3. Populate the page
    document.getElementById('content-hero').innerHTML = `
        <img src="assets/img/thumbnails/${item.image}" alt="${item.title}" style="max-width: 300px; float: right; margin-left: 20px;">
        <h1>${item.title}</h1>
        <p class="category">${item.category.toUpperCase()} | ${item.type ? item.type.toUpperCase() : 'COURSE'}</p>
        <p>${item.description}</p>
        <a href="#" class="button-primary">Start / Study</a>
    `;

    document.getElementById('info-box').innerHTML = `
        <h3>Details</h3>
        <p><strong>Type:</strong> ${item.type || 'Course'}</p>
        <p><strong>Category:</strong> ${item.category}</p>
        ${item.author ? `<p><strong>Author:</strong> ${item.author}</p>` : ''}
        ${item.duration ? `<p><strong>Duration:</strong> ${item.duration}</p>` : ''}
        ${item.level ? `<p><strong>Level:</strong> ${item.level}</p>` : ''}
        <p><strong>Rating:</strong> ${item.rating || 'N/A'}</p>
    `;
    
    // Add extra descriptive text (for realism)
    document.getElementById('main-description').innerHTML = `
        <h3>Detailed Description</h3>
        <p>This content dives deep into the concepts of ${item.title} and is ideal for those seeking knowledge on the topic.</p>
        <p>You will cover all the basic and advanced topics, with practical exercises (only if it's a course).</p>
    `;
}
function loadCoursesPage() {
    const filterSelect = document.getElementById('category-filter');
    const coursesContainer = document.getElementById('courses-listing');
    const levelFilterSelect = document.getElementById('level-filter');
    
    // 1. Populate Filters (Categories)
    if (filterSelect) {
        // Clear and Add "All" option
        filterSelect.innerHTML = '<option value="all">All Categories</option>'; 
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat.name.toLowerCase();
            option.textContent = cat.name;
            filterSelect.appendChild(option);
        });
    }

    // 2. Populate Filters (Level)
    const levels = ['beginner', 'intermediate', 'advanced'];
    if (levelFilterSelect) {
        levelFilterSelect.innerHTML = '<option value="all">All Levels</option>';
        levels.forEach(level => {
             levelFilterSelect.innerHTML += `<option value="${level}">${level.charAt(0).toUpperCase() + level.slice(1)}</option>`;
        });
    }

    // 3. Connect Event Listeners for Filtering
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
    
    // 4. Initial load of all courses
    renderCourses('all', 'all', coursesContainer);
}


function renderCourses(categoryFilter, levelFilter, container) {
    container.innerHTML = ''; // Clear list
    let filteredList = coursesData;

    // Filter by Category
    if (categoryFilter !== 'all') {
        filteredList = filteredList.filter(course => course.category === categoryFilter);
    }
    
    // Filter by Level
    if (levelFilter !== 'all') {
        filteredList = filteredList.filter(course => course.level === levelFilter);
    }

    if (filteredList.length === 0) {
        container.innerHTML = '<p class="no-results">No courses found for the selected criteria.</p>';
        return;
    }

    filteredList.forEach(course => {
        container.appendChild(createCourseCard(course));
    });
}
