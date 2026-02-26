// Mobile Menu Toggle
function initMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navMenu = document.querySelector('.nav-menu');
  
  if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!menuBtn.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
      }
    });
  }
}

// Accordion Functionality
function initAccordion() {
  const accordionTriggers = document.querySelectorAll('.accordion-trigger');
  
  accordionTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const content = trigger.nextElementSibling;
      const isActive = trigger.classList.contains('active');
      
      // Close all accordions
      document.querySelectorAll('.accordion-trigger').forEach(t => {
        t.classList.remove('active');
        t.nextElementSibling.classList.remove('active');
      });
      
      // Open clicked accordion if it wasn't active
      if (!isActive) {
        trigger.classList.add('active');
        content.classList.add('active');
      }
    });
  });
}

// Form Submission
function initContactForm() {
  const form = document.querySelector('#contact-form');
  
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get form data
      const formData = {
        name: form.querySelector('#name').value,
        phone: form.querySelector('#phone').value,
        email: form.querySelector('#email').value,
        service: form.querySelector('#service').value,
        date: form.querySelector('#date').value,
        message: form.querySelector('#message').value,
      };
      
      console.log('Form submitted:', formData);
      
      // Show success message
      const formContainer = form.parentElement;
      formContainer.innerHTML = `
        <div class="success-card">
          <div class="success-icon">
            <svg class="icon-xl" style="color: white;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 class="success-title">送信完了</h3>
          <p class="success-text">
            お問い合わせありがとうございます。<br />
            24時間以内にご返信いたします。
          </p>
        </div>
      `;
      
      // Reset after 3 seconds
      setTimeout(() => {
        location.reload();
      }, 3000);
    });
  }
}

// Smooth Scroll
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#' && href !== '') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth'
          });
        }
      }
    });
  });
}

// Highlight Active Navigation
function initActiveNav() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath === currentPath || 
        (currentPath === '/' && linkPath === 'index.html') ||
        (currentPath.includes(linkPath.replace('.html', '')) && linkPath !== 'index.html')) {
      link.style.color = '#2563eb';
      link.style.fontWeight = '700';
    }
  });
}

// Initialize all functions when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initAccordion();
  initContactForm();
  initSmoothScroll();
  initActiveNav();
  initCookieConsent();
});

// Cookie Consent Functionality
function initCookieConsent() {
  // Check if user has already made a choice
  const cookieConsent = getCookie('cookieConsent');
  
  if (!cookieConsent) {
    // Show cookie banner after a short delay
    setTimeout(() => {
      showCookieBanner();
    }, 1000);
  }
}

function showCookieBanner() {
  // Create cookie consent banner
  const banner = document.createElement('div');
  banner.className = 'cookie-consent';
  banner.innerHTML = `
    <div class="cookie-consent-content">
      <div class="cookie-consent-text">
        <h3>🍪 クッキーの使用について</h3>
        <p>
          当サイトでは、サイトの利便性向上のためクッキーを使用しています。
          詳細は<a href="cookies.html">クッキーポリシー</a>をご覧ください。
        </p>
      </div>
      <div class="cookie-consent-buttons">
        <button class="cookie-btn cookie-btn-accept" onclick="acceptCookies()">同意する</button>
        <button class="cookie-btn cookie-btn-decline" onclick="declineCookies()">拒否する</button>
        <button class="cookie-btn cookie-btn-settings" onclick="window.location.href='cookies.html'">詳細設定</button>
      </div>
    </div>
  `;
  
  document.body.appendChild(banner);
  
  // Show banner with animation
  setTimeout(() => {
    banner.classList.add('show');
  }, 100);
}

function acceptCookies() {
  setCookie('cookieConsent', 'accepted', 365);
  hideCookieBanner();
  
  // Enable analytics or other cookies here
  console.log('Cookies accepted');
}

function declineCookies() {
  setCookie('cookieConsent', 'declined', 365);
  hideCookieBanner();
  
  // Disable analytics or other cookies here
  console.log('Cookies declined');
}

function hideCookieBanner() {
  const banner = document.querySelector('.cookie-consent');
  if (banner) {
    banner.classList.remove('show');
    setTimeout(() => {
      banner.remove();
    }, 300);
  }
}

// Cookie utility functions
function setCookie(name, value, days) {
  const date = new Date();
  date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
  const expires = 'expires=' + date.toUTCString();
  document.cookie = name + '=' + value + ';' + expires + ';path=/';
}

function getCookie(name) {
  const nameEQ = name + '=';
  const ca = document.cookie.split(';');
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) === ' ') c = c.substring(1, c.length);
    if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
  }
  return null;
}