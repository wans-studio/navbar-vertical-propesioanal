// Get DOM elements
const sidebar = document.getElementById('sidebar');
const toggleBtnMain = document.getElementById('toggleBtnMain');
const mainContent = document.getElementById('mainContent');

// Load sidebar state from localStorage
const sidebarState = localStorage.getItem('sidebarState');
if (sidebarState === 'hidden') {
    sidebar.classList.add('hidden');
}

// Toggle sidebar visibility
if (toggleBtnMain) {
    toggleBtnMain.addEventListener('click', () => {
        sidebar.classList.toggle('hidden');
        
        // Save state to localStorage
        if (sidebar.classList.contains('hidden')) {
            localStorage.setItem('sidebarState', 'hidden');
        } else {
            localStorage.setItem('sidebarState', 'visible');
        }
        
        // On mobile, toggle active class
        if (window.innerWidth <= 768) {
            sidebar.classList.toggle('active');
        }
    });
}

// Close sidebar when clicking outside on mobile
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        if (!sidebar.contains(e.target) && !toggleBtnMain.contains(e.target)) {
            sidebar.classList.remove('active');
        }
    }
});

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        if (window.innerWidth > 768) {
            sidebar.classList.remove('active');
        }
    }, 250);
});

// Logout button functionality
const logoutBtn = document.querySelector('.logout-btn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        if (confirm('Apakah Anda yakin ingin logout?')) {
            alert('Logout berhasil!');
            // Redirect to login page or handle logout
            // window.location.href = 'login.html';
        }
    });
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add hover effect to cards
const cards = document.querySelectorAll('.card, .stat-card, .project-card, .analytics-card, .team-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});