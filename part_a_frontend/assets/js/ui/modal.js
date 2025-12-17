
function showModal(contentHTML) {
    const modal = document.getElementById('app-modal') || createModalElement();
    const content = modal.querySelector('.modal-content-area');
    
    content.innerHTML = contentHTML;
    modal.style.display = 'flex';
}
// Function to show details in modal
function showContentDetailsModal(contentId) {
    const modalContent = `<iframe src="content-details.html?id=${contentId}" style="width:100%; height:80vh; border:none;"></iframe>`;
    showModal(modalContent);
}
function showCourseDetailsModal(courseId) {
    const modalContent = `<iframe src="course-details.html?id=${courseId}" style="width:100%; height:80vh; border:none;"></iframe>`;
    showModal(modalContent);
}

function hideModal() {
    const modal = document.getElementById('app-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function createModalElement() {
    const modal = document.createElement('div');
    modal.id = 'app-modal';
    modal.classList.add('modal-overlay');
    modal.innerHTML = `
        <div class="modal-dialog">
            <div class="modal-header">
                <button class="modal-close-button" onclick="hideModal()">✕</button>
            </div>
            <div class="modal-content-area"></div>
        </div>
    `;
    document.body.appendChild(modal);
    
    // Κλείσιμο όταν πατηθεί έξω από το dialog
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            hideModal();
        }
    });
    
    return modal;
}
