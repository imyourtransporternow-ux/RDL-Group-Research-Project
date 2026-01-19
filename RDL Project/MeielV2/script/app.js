// DOM Elements
const contentContainer = document.getElementById('content-container');
const navLinks = document.querySelectorAll('.nav-link');
const loadingEl = document.querySelector('.loading');

// Page configuration
const pages = {
    home: 'pages/home.html',
    about: 'pages/about.html',
    map: 'pages/map.html',
    contact: 'pages/contact.html'
};

// Current page state
let currentPage = 'home';

// Function to load page content
async function loadPage(pageName) {
    try {
        // Show loading indicator
        contentContainer.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i><p>Loading content...</p></div>';
        
        // Fetch the page content
        const response = await fetch(pages[pageName]);
        
        if (!response.ok) {
            throw new Error(`Failed to load page: ${pageName}`);
        }
        
        const content = await response.text();
        
        // Update content container
        contentContainer.innerHTML = content;
        
        // Update active state in navigation
        updateActiveNav(pageName);
        
        // Update browser history
        history.pushState({ page: pageName }, '', `#${pageName}`);
        
        // Store current page
        currentPage = pageName;
        
    } catch (error) {
        console.error('Error loading page:', error);
        contentContainer.innerHTML = `
            <div class="error">
                <i class="fas fa-exclamation-triangle"></i>
                <h2>Page Not Found</h2>
                <p>Sorry, the page you requested could not be loaded.</p>
                <button onclick="loadPage('home')" class="btn">Return to Home</button>
            </div>
        `;
    }
}

// Function to update active navigation state
function updateActiveNav(activePage) {
    navLinks.forEach(link => {
        const page = link.getAttribute('data-page');
        
        if (page === activePage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Function to handle navigation clicks
function setupNavigation() {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageName = link.getAttribute('data-page');
            
            if (pageName !== currentPage) {
                loadPage(pageName);
            }
        });
    });
}

// Handle browser back/forward buttons
window.addEventListener('popstate', (event) => {
    if (event.state && event.state.page) {
        loadPage(event.state.page);
    }
});

// Handle hash changes (direct links)
window.addEventListener('hashchange', () => {
    const hash = window.location.hash.substring(1);
    if (pages[hash]) {
        loadPage(hash);
    }
});

// Handle initial page load
window.addEventListener('DOMContentLoaded', () => {
    // Check if there's a hash in the URL
    const hash = window.location.hash.substring(1);
    
    if (hash && pages[hash]) {
        loadPage(hash);
    } else {
        // Load default page
        loadPage('home');
    }
    
    // Setup navigation
    setupNavigation();
    
    // Setup hamburger menu for mobile
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('show');
            hamburger.innerHTML = navMenu.classList.contains('show') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }
});