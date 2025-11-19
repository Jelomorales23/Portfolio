/* ========================================
   MOBILE MENU JAVASCRIPT
   Save this as: mobile-menu.js
   ======================================== */

// Wait for page to load
document.addEventListener('DOMContentLoaded', function() {
  
  // Get the hamburger menu and navigation
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.querySelector('nav ul');

  // Check if elements exist (safety check)
  if (menuToggle && navMenu) {
    
    // Toggle menu when hamburger is clicked
    menuToggle.addEventListener('click', function() {
      menuToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking any nav link
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
      const isClickInsideNav = navMenu.contains(event.target);
      const isClickOnToggle = menuToggle.contains(event.target);
      
      if (!isClickInsideNav && !isClickOnToggle && navMenu.classList.contains('active')) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
  }
  
});