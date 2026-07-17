/* -------------------------------------------------------------
   LION HEART ADVERTISING - Global Interactions
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header scroll effect
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Mobile Menu Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
      document.body.classList.toggle('mobile-menu-active');
    });

    // Close mobile menu when a nav link is clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('mobile-menu-active');
      });
    });
  }

  // 3. FAQ Accordion Logic
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(item => {
    item.addEventListener('click', function() {
      const parent = this.parentElement;
      const content = this.nextElementSibling;
      
      // Close other active items
      document.querySelectorAll('.accordion-item').forEach(accItem => {
        if (accItem !== parent && accItem.classList.contains('active')) {
          accItem.classList.remove('active');
          accItem.querySelector('.accordion-content').style.maxHeight = null;
        }
      });

      // Toggle current item
      parent.classList.toggle('active');
      if (parent.classList.contains('active')) {
        content.style.maxHeight = content.scrollHeight + "px";
      } else {
        content.style.maxHeight = null;
      }
    });
  });

  // 4. Contact Form Submission Mock
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Simple validation
      const name = document.getElementById('formName').value;
      const email = document.getElementById('formEmail').value;
      const msg = document.getElementById('formMessage').value;
      
      if (name && email && msg) {
        // Show success state
        contactForm.innerHTML = `
          <div style="text-align: center; padding: 2rem 0; animation: fadeIn 0.5s ease-out;">
            <div style="font-size: 3.5rem; color: var(--primary); margin-bottom: 1rem;">✓</div>
            <h3 style="margin-bottom: 0.5rem;">Thank you, ${name}!</h3>
            <p style="color: var(--text-main); margin-bottom: 0;">We've received your message and will reach out to you within 24 hours.</p>
          </div>
        `;
      }
    });
  }
});
