document.addEventListener('DOMContentLoaded', () => {
    // Loader Handling
    const loader = document.getElementById('loader');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('loader-hidden');
            }, 600);
        });
    }

    // Scroll handling for glass header
    const header = document.querySelector('.glass-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.boxShadow = 'var(--shadow-md)';
            } else {
                header.style.background = 'rgba(255, 255, 255, 0.8)';
                header.style.boxShadow = 'none';
            }
        });
    }

    // Role-based login handling with persistence
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('userEmail').value;
            const role = document.getElementById('roleSelect').value;
            
            // Persist for dashboard display
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userRole', role);
            
            const btn = loginForm.querySelector('button');
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Authenticating...';
            btn.disabled = true;

            setTimeout(() => {
                if (role === 'Researcher') {
                    window.location.href = 'researcher-dashboard.html';
                } else if (role === 'Patient') {
                    window.location.href = 'patient-dashboard.html';
                }
            }, 1000);
        });
    }

    // Dashboard Email Display
    const emailDisplay = document.getElementById('user-email-display');
    if (emailDisplay) {
        const storedEmail = localStorage.getItem('userEmail');
        if (storedEmail) {
            emailDisplay.textContent = storedEmail;
        }
    }

    // Initialize AOS if available
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    }

    // Mobile Menu Toggle
    // Mobile Menu & Sidebar Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });
    }

    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            const icon = sidebarToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });
    }

});
