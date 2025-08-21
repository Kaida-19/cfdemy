/* Contact: 09034946380 */
/**
 * Drag and Drop File Upload
 */
function initializeDragAndDrop() {
    const uploadArea = document.getElementById('upload-area');
    const fileInput = document.getElementById('file-input');
    
    if (!uploadArea || !fileInput) return;
    
    // Prevent default drag behaviors
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, preventDefaults, false);
        document.body.addEventListener(eventName, preventDefaults, false);
    });
    
    // Highlight drop area when dragging over
    ['dragenter', 'dragover'].forEach(eventName => {
        uploadArea.addEventListener(eventName, highlight, false);
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, unhighlight, false);
    });
    
    // Handle dropped files
    uploadArea.addEventListener('drop', handleDrop, false);
    
    // Handle click to browse
    uploadArea.addEventListener('click', function() {
        fileInput.click();
    });
    
    // Handle file selection
    fileInput.addEventListener('change', function(e) {
        handleFiles(e.target.files);
    });
    
    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }
    
    function highlight() {
        uploadArea.classList.add('drag-over');
    }
    
    function unhighlight() {
        uploadArea.classList.remove('drag-over');
    }
    
    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles(files);
    }
    
    function handleFiles(files) {
        Array.from(files).forEach(uploadFile);
    }
    
    function uploadFile(file) {
        // Create upload progress UI
        const uploadItem = createUploadItem(file);
        const uploadList = getOrCreateUploadList();
        uploadList.appendChild(uploadItem);
        
        // Simulate file upload progress
        simulateUpload(file, uploadItem);
        
        // Show success message
        setTimeout(() => {
            showToast(`${file.name} uploaded successfully!`, 'success');
        }, 2000);
    }
    
    function createUploadItem(file) {
        const item = document.createElement('div');
        item.className = 'upload-item';
        
        const fileSize = (file.size / 1024 / 1024).toFixed(2);
        const fileIcon = getFileIcon(file.type);
        
        item.innerHTML = `
            <div class="upload-icon">
                <i class="fas fa-${fileIcon}"></i>
            </div>
            <div class="upload-info">
                <div class="upload-name">${file.name}</div>
                <div class="upload-size">${fileSize} MB</div>
            </div>
            <div class="upload-progress">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: 0%"></div>
                </div>
                <span class="progress-text">0%</span>
            </div>
        `;
        
        return item;
    }
    
    function getFileIcon(fileType) {
        if (fileType.startsWith('video/')) return 'play-circle';
        if (fileType.startsWith('image/')) return 'image';
        if (fileType === 'application/pdf') return 'file-pdf';
        if (fileType.includes('zip') || fileType.includes('rar')) return 'file-archive';
        return 'file';
    }
    
    function getOrCreateUploadList() {
        let uploadList = document.getElementById('upload-list');
        if (!uploadList) {
            uploadList = document.createElement('div');
            uploadList.id = 'upload-list';
            uploadList.className = 'upload-list';
            uploadArea.parentNode.insertBefore(uploadList, uploadArea.nextSibling);
        }
        return uploadList;
    }
    
    function simulateUpload(file, uploadItem) {
        const progressFill = uploadItem.querySelector('.progress-fill');
        const progressText = uploadItem.querySelector('.progress-text');
        
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress > 100) progress = 100;
            
            progressFill.style.width = progress + '%';
            progressText.textContent = Math.round(progress) + '%';
            
            if (progress >= 100) {
                clearInterval(interval);
                uploadItem.classList.add('upload-complete');
                
                // Add to courses list
                addCourseFromFile(file);
            }
        }, 200);
    }
    
    function addCourseFromFile(file) {
        const newCourse = {
            id: Date.now(),
            title: file.name.replace(/\.[^/.]+$/, ''), // Remove extension
            description: 'Recently uploaded course',
            students: 0,
            rating: 0,
            category: 'Uncategorized',
            price: 0
        };
        
        AppState.courses.push(newCourse);
        updateCoursesGrid();
        saveAppState();
    }
}

/**
 * Charts Integration
 */
function initializeCharts() {
    // Initialize revenue chart for analytics
    const ctx = document.getElementById('revenue-chart');
    if (ctx && typeof Chart !== 'undefined') {
        createRevenueChart(ctx);
    }
}

function createRevenueChart(ctx) {
    const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(139, 92, 246, 0.3)');
    gradient.addColorStop(1, 'rgba(139, 92, 246, 0.05)');
    
    window.revenueChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
            datasets: [{
                label: 'Revenue',
                data: [12000, 15000, 13000, 18000, 16000, 20000, 20934],
                borderColor: '#8B5CF6',
                backgroundColor: gradient,
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#8B5CF6',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false,
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#B8BCC8'
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#B8BCC8',
                        callback: function(value) {
                            return '$' + (value / 1000) + 'k';
                        }
                    }
                }
            },
            interaction: {
                intersect: false
            },
            elements: {
                point: {
                    hoverBackgroundColor: '#A855F7',
                    hoverBorderColor: '#ffffff'
                }
            }
        }
    });
}

function updateAnalyticsCharts() {
    if (window.revenueChart) {
        // Update chart data with animation
        window.revenueChart.data.datasets[0].data = [
            12000 + Math.random() * 2000,
            15000 + Math.random() * 2000,
            13000 + Math.random() * 2000,
            18000 + Math.random() * 2000,
            16000 + Math.random() * 2000,
            20000 + Math.random() * 2000,
            AppState.user.balance
        ];
        window.revenueChart.update('active');
    }
}

/**
 * Course Management
 */
function updateCoursesGrid() {
    const coursesGrid = document.querySelector('.courses-grid');
    if (!coursesGrid) return;
    
    coursesGrid.innerHTML = '';
    
    AppState.courses.forEach(course => {
        const courseCard = createCourseCard(course);
        coursesGrid.appendChild(courseCard);
    });
}

function createCourseCard(course) {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.setAttribute('data-course-id', course.id);
    
    card.innerHTML = `
        <div class="course-thumbnail">
            <i class="fas fa-play-circle"></i>
        </div>
        <div class="course-info">
            <h4>${course.title}</h4>
            <p>${course.description}</p>
            <div class="course-stats">
                <span><i class="fas fa-users"></i> ${course.students.toLocaleString()} students</span>
                <span><i class="fas fa-star"></i> ${course.rating || 'New'}</span>
            </div>
        </div>
        <div class="course-actions">
            <button class="edit-btn" onclick="editCourse(${course.id})">
                <i class="fas fa-edit"></i>
            </button>
            <button class="delete-btn" onclick="deleteCourse(${course.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
    
    // Add hover effects
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-4px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
    
    return card;
}

function editCourse(courseId) {
    const course = AppState.courses.find(c => c.id === courseId);
    if (course) {
        // Create edit course modal or navigate to edit page
        showToast(`Edit course: ${course.title}`, 'info');
        // Implementation for course editing would go here
    }
}

function deleteCourse(courseId) {
    const course = AppState.courses.find(c => c.id === courseId);
    if (course && confirm(`Are you sure you want to delete "${course.title}"?`)) {
        AppState.courses = AppState.courses.filter(c => c.id !== courseId);
        updateCoursesGrid();
        saveAppState();
        showToast('Course deleted successfully', 'success');
    }
}

/**
 * Payment Methods Management
 */
function updatePaymentMethods() {
    // This would typically fetch and display payment methods
    // For now, we'll use the static display in the HTML
    
    const paymentMethods = [
        {
            type: 'visa',
            last4: '4532',
            expiry: '12/24',
            icon: 'fab fa-cc-visa'
        },
        {
            type: 'paypal',
            email: 'educator@email.com',
            icon: 'fab fa-paypal'
        }
    ];
    
    // Update payment methods display if needed
    console.log('Payment methods updated:', paymentMethods);
}

/**
 * Profile Management
 */
function updateProfileData() {
    const profileElements = {
        username: document.querySelector('.profile-header h2'),
        students: document.querySelector('.profile-stats .stat:nth-child(1) .stat-number'),
        following: document.querySelector('.profile-stats .stat:nth-child(2) .stat-number'),
        courses: document.querySelector('.profile-stats .stat:nth-child(3) .stat-number')
    };
    
    if (profileElements.username) {
        profileElements.username.textContent = AppState.user.username;
    }
    
    if (profileElements.students) {
        profileElements.students.textContent = AppState.user.students;
    }
    
    if (profileElements.following) {
        profileElements.following.textContent = AppState.user.following >= 1000 ? 
            `${(AppState.user.following/1000).toFixed(1)}k` : 
            AppState.user.following;
    }
    
    if (profileElements.courses) {
        profileElements.courses.textContent = AppState.user.courses;
    }
}

/**
 * Form Validation
 */
function validateForm(formElement) {
    const inputs = formElement.querySelectorAll('input, select, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
        const isInputValid = validateInput(input);
        if (!isInputValid) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateInput(input) {
    const value = input.value.trim();
    let isValid = true;
    
    // Remove existing error styling
    input.classList.remove('error');
    removeErrorMessage(input);
    
    // Required field validation
    if (input.hasAttribute('required') && !value) {
        showInputError(input, 'This field is required');
        isValid = false;
    }
    
    // Email validation
    if (input.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showInputError(input, 'Please enter a valid email address');
            isValid = false;
        }
    }
    
    // Phone validation
    if (input.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
            showInputError(input, 'Please enter a valid phone number');
            isValid = false;
        }
    }
    
    // Number validation
    if (input.type === 'number' && value) {
        const numValue = parseFloat(value);
        if (isNaN(numValue) || numValue < 0) {
            showInputError(input, 'Please enter a valid number');
            isValid = false;
        }
    }
    
    return isValid;
}

function showInputError(input, message) {
    input.classList.add('error');
    
    const errorElement = document.createElement('div');
    errorElement.className = 'input-error';
    errorElement.textContent = message;
    
    input.parentNode.appendChild(errorElement);
}

function removeErrorMessage(input) {
    const errorElement = input.parentNode.querySelector('.input-error');
    if (errorElement) {
        errorElement.remove();
    }
}

/**
 * Search Functionality
 */
function initializeSearch() {
    const searchInputs = document.querySelectorAll('input[type="search"], .search-input');
    
    searchInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            const query = e.target.value.toLowerCase().trim();
            handleSearch(query, input);
        });
    });
}

function handleSearch(query, inputElement) {
    // Determine what to search based on the current section
    const currentSection = AppState.currentSection;
    
    switch (currentSection) {
        case 'courses':
            searchCourses(query);
            break;
        case 'community':
            searchCommunity(query);
            break;
        case 'monetization':
            searchTransactions(query);
            break;
        default:
            console.log('Search in:', currentSection, 'Query:', query);
    }
}

function searchCourses(query) {
    const courseCards = document.querySelectorAll('.course-card');
    
    courseCards.forEach(card => {
        const title = card.querySelector('h4').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();
        
        const matches = title.includes(query) || description.includes(query);
        card.style.display = matches ? 'block' : 'none';
    });
}

function searchCommunity(query) {
    const activityItems = document.querySelectorAll('.activity-item');
    
    activityItems.forEach(item => {
        const content = item.textContent.toLowerCase();
        const matches = content.includes(query);
        item.style.display = matches ? 'block' : 'none';
    });
}

function searchTransactions(query) {
    const transactionItems = document.querySelectorAll('.transaction-item, .expense-item');
    
    transactionItems.forEach(item => {
        const content = item.textContent.toLowerCase();
        const matches = content.includes(query);
        item.style.display = matches ? 'flex' : 'none';
    });
}

/**
 * Keyboard Shortcuts
 */
function initializeKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Only trigger shortcuts when not typing in inputs
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            return;
        }
        
        const key = e.key.toLowerCase();
        const ctrlOrCmd = e.ctrlKey || e.metaKey;
        
        // Keyboard shortcuts
        if (ctrlOrCmd) {
            switch (key) {
                case 'n':
                    e.preventDefault();
                    showUploadModal();
                    break;
                case 'p':
                    e.preventDefault();
                    showSection('profile');
                    break;
                case 's':
                    e.preventDefault();
                    showSection('settings');
                    break;
                case '/':
                    e.preventDefault();
                    focusSearchInput();
                    break;
            }
        } else {
            switch (key) {
                case 'escape':
                    closeAllModals();
                    closeNotifications();
                    break;
                case '?':
                    showKeyboardShortcuts();
                    break;
            }
        }
    });
}

function focusSearchInput() {
    const searchInput = document.querySelector('.search-input, input[type="search"]');
    if (searchInput) {
        searchInput.focus();
    }
}

function showKeyboardShortcuts() {
    const shortcuts = [
        'Ctrl+N: Upload new course',
        'Ctrl+P: Go to profile',
        'Ctrl+S: Go to settings',
        'Ctrl+/: Focus search',
        'Escape: Close modals/panels',
        '?: Show this help'
    ];
    
    showToast(shortcuts.join('\n'), 'info');
}

/**
 * Accessibility Features
 */
function initializeAccessibility() {
    // Add skip link for keyboard users
    addSkipLink();
    
    // Improve focus management
    manageFocus();
    
    // Add ARIA labels where needed
    addAriaLabels();
}

function addSkipLink() {
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: var(--primary-color);
        color: white;
        padding: 8px;
        text-decoration: none;
        border-radius: 4px;
        z-index: 10000;
        transition: top 0.2s;
    `;
    
    skipLink.addEventListener('focus', function() {
        this.style.top = '6px';
    });
    
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
}

function manageFocus() {
    // Trap focus in modals
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                trapFocus(e, modal);
            }
        });
    });
}

function trapFocus(e, container) {
    const focusableElements = container.querySelectorAll(
        'button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    if (e.shiftKey) {
        if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
        }
    } else {
        if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
        }
    }
}

function addAriaLabels() {
    // Add ARIA labels to interactive elements without visible text
    const buttons = document.querySelectorAll('button:not([aria-label])');
    buttons.forEach(button => {
        const icon = button.querySelector('i');
        if (icon && !button.textContent.trim()) {
            // Generate label based on icon class
            const iconClass = icon.className;
            let label = 'Button';
            
            if (iconClass.includes('menu')) label = 'Toggle menu';
            else if (iconClass.includes('bell')) label = 'Show notifications';
            else if (iconClass.includes('edit')) label = 'Edit';
            else if (iconClass.includes('delete') || iconClass.includes('trash')) label = 'Delete';
            else if (iconClass.includes('close') || iconClass.includes('times')) label = 'Close';
            
            button.setAttribute('aria-label', label);
        }
    });
}

// Initialize components when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initializeSearch();
    initializeKeyboardShortcuts();
    initializeAccessibility();
});

// Export functions for global access
window.editCourse = editCourse;
window.deleteCourse = deleteCourse;
window.validateForm = validateForm;
window.updateCoursesGrid = updateCoursesGrid;
window.updateAnalyticsCharts = updateAnalyticsCharts;
window.updatePaymentMethods = updatePaymentMethods;
window.updateProfileData = updateProfileData;

console.log('Creator Flow Academy components.js loaded');
