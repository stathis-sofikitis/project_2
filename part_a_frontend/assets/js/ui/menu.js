        
function initializeMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle-button');
    const mainNav = document.getElementById('main-navigation');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            
            // Ενημέρωση ARIA attributes
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            mainNav.setAttribute('aria-expanded', !isExpanded);
            mainNav.classList.toggle('open-menu');
            // Αλλαγή εικονιδίου
            menuToggle.textContent = isExpanded ? '☰' : '✕';
        });
    }
}