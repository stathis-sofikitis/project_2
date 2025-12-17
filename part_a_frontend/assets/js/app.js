
document.addEventListener('DOMContentLoaded', () => {
    
    // Introduction: Mobile Menu Initialization
    if (typeof initializeMobileMenu === 'function') {
        initializeMobileMenu();
    }

    //Home Page (index.html)
    if (document.body.id === 'home-page') {
        loadHomePageContent();
    }
    //courses page
    if (document.body.id === 'courses-page') {
        loadCoursesPage();
    }
    //books page
    if (document.body.id === 'books-page') {
        loadBooksPage();
    }
    //video page
    if (document.body.id === 'videos-page') {
        loadVideosPage();
    }
    //registration page
    if (document.body.id === 'register-page') {
        const registrationForm = document.getElementById('registration-form'); 
        registrationForm.addEventListener('submit', handleRegistrationSubmit);   }

    const currentPath = window.location.pathname;

    if (currentPath.includes('content-details.html')) {
        loadContentDetailsPage();
    }
});

function createMediaCard(item) {
    const article = document.createElement('article');
    article.classList.add('media-card', 'course-card'); 
    article.innerHTML = `
        <img class="card-image" src="assets/img/thumbnails/${item.image || 'default.jpg'}" 
            alt="${item.title}" 
            loading="lazy"
            onerror="this.onerror=null; this.src='assets/img/thumbnails/default_course.jpg';">
        <h4>${item.title}</h4>
        <p class="category">${item.category.toUpperCase()}</p>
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
        <img src="assets/img/thumbnails/${course.image}" 
            alt="${course.title}" 
            loading="lazy" 
            onerror="this.onerror=null; this.src='assets/img/thumbnails/default_course.jpg';">
        <h4>${course.title}</h4>
        <p class="category">Category : ${course.category.toUpperCase()}</p>
        <p>${course.description.substring(0, 80)}...</p>
        <div class="meta">
            <span>Level: ${course.level} (${course.difficulty}/3)</span>
            <span>Duration: ${course.duration}</span>
        </div>
        <button onclick="showContentDetailsModal('${course.id}')" class="button-primary small">Details</button>
    `;
    return article;
}

// Used in index.html
function loadHomePageContent() {
    const categoryList = document.querySelector('#categories .category-grid');
    const featuredList = document.getElementById('featured-items-list');
    
    // Loading Categories (same logic)
    categories.forEach(cat => { /* ... (category loading logic) ... */ });


    const featuredCourses = coursesData.slice(0, 2);
    const featuredBooks = booksData.slice(0, 2);

    featuredCourses.forEach(course => {
        featuredList.appendChild(createCourseCard(course));
    });
    featuredBooks.forEach(book => {
        featuredList.appendChild(createMediaCard(book));
    });
}

//load the books page with filters
function loadBooksPage() {
    const categoryFilter = document.getElementById('books-category-filter');
    const mediaContainer = document.getElementById('media-listing');

    // make filter dropdaown options
    categoryFilter.innerHTML = '<option value="all">All Categories</option>'; 
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat.name.toLowerCase();
            option.textContent = cat.name;
            categoryFilter.appendChild(option);
        });

    if (!mediaContainer) {
        console.error("ERROR: 'media-listing' container not found. Check the ID in books.html.");
        return;
    }

    const applyFilters = () => {
        renderContent(booksData, mediaContainer, getFilters('books'));
    };

    if (categoryFilter) {
        categoryFilter.addEventListener('change', applyFilters);
    }

    //load before filter is selected
    renderContent(booksData, mediaContainer, getFilters('books')); 
}

//load the books page with filters
function loadVideosPage() {
    const categoryFilter = document.getElementById('video-category-filter');
    const mediaContainer = document.getElementById('media-listing');
        
    // make filter dropdaown options
    categoryFilter.innerHTML = '<option value="all">All Categories</option>'; 
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat.name.toLowerCase();
            option.textContent = cat.name;
            categoryFilter.appendChild(option);
        });

    if (!mediaContainer) {
        console.error("ERROR: 'media-listing' container not found. Check the ID in books.html.");
        return;
    }

    const applyFilters = () => {
        renderContent(videosData, mediaContainer, getFilters('videos'));
    };

    if (categoryFilter) {
        categoryFilter.addEventListener('change', applyFilters);
    }

    //load before filter is selected
    renderContent(videosData, mediaContainer, getFilters('videos'));
}

//use this for books and videos filter and display the cards
function renderContent(data, container, filters = [] ) {
    container.innerHTML = '';
    const filteredList = data.filter(item =>
        filters.every(({ key, value }) => 
            value === 'all' || item[key].toLowerCase() === value
        )
    );

    if (filteredList.length === 0) {
        container.innerHTML = `<p class="no-results">No results where found for your search, please try different filters</p>`;
        return;
    }

    filteredList
        .map(createMediaCard)
        .forEach(card => container.appendChild(card));
}
//this is for content_details which used inside a modal
function loadContentDetailsPage() {
    // Get ID from URL: ?id=c1
    const urlParams = new URLSearchParams(window.location.search);
    const contentId = urlParams.get('id');

    if (!contentId) {
        document.getElementById('details-page').innerHTML = '<h2>Error: Content ID not found.</h2>';
        return;
    }

    // Combine all content data
    const allContent = [...coursesData, ...booksData, ...videosData];

    //find content (search in both Courses and Books/Videos)
    const item = allContent.find(i => i.id === contentId);

    if (!item) {
        document.getElementById('details-page').innerHTML = `<h2>Error: Content with ID ${contentId} not found.</h2>`;
        return;
    }

    //Populate the page
    document.getElementById('content-hero').innerHTML = `
        <img src="assets/img/thumbnails/${item.image}" alt="${item.title}" 
        style="max-width: 300px; 
        float: right; margin-left: 20px;"
        onerror="this.onerror=null; this.src='assets/img/thumbnails/default_course.jpg';">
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
    // add more details 
    document.getElementById('main-description').innerHTML = `
        <h3>Detailed Description</h3>
        <p>This content dives deep into the concepts of ${item.title} and is ideal for those seeking knowledge on the topic.</p>
        <p>You will cover all the basic and advanced topics.</p>
    `;
}
function loadCoursesPage() {
    const filterSelect = document.getElementById('category-filter');
    const coursesContainer = document.getElementById('courses-listing');
    const levelFilterSelect = document.getElementById('level-filter');
    
    // make filter dropdaown options(categoty)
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

    // make filter dropdaown options(levels)    
    const levels = ['beginner', 'intermediate', 'advanced'];
    if (levelFilterSelect) {
        levelFilterSelect.innerHTML = '<option value="all">All Levels</option>';
        levels.forEach(level => {
             levelFilterSelect.innerHTML += `<option value="${level}">${level.charAt(0).toUpperCase() + level.slice(1)}</option>`;
        });
    }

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
    
    //load1 before filter is selected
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

function getFilters(type){
    if(type === 'courses'){
    const categoryFilter = document.getElementById('category-filter');
    const levelFilter = document.getElementById('level-filter');
    return[{key: 'category', value: categoryFilter ? categoryFilter.value : 'all'},
           {key: 'level', value: levelFilter ? levelFilter.value : 'all'}];
    } 
    else if (type === 'books'){
    const categoryFilter = document.getElementById('books-category-filter');
    const catFilterValue = categoryFilter ? categoryFilter.value : 'all';
    return [{key: 'category', value: catFilterValue}];
    }
    else if (type === 'videos'){
    const categoryFilter = document.getElementById('video-category-filter');
    const catFilterValue = categoryFilter ? categoryFilter.value : 'all';
    return [{key: 'category', value: catFilterValue}];
    }
}

