/* 
   AAREFA RIZWAN - MAIN APP UTILITIES & INTERACTION ENGINE
*/

document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initActiveNavLink();
  initMobileMenu();
  initCustomCursor();
  initAdminGlobalShortcut();
});

// Navbar scroll backdrop transition
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar-custom');
  if (!navbar) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// Active Nav Link detection
function initActiveNavLink() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link-custom, .mobile-nav-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Mobile Overlay Menu Toggle
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const overlay = document.querySelector('.mobile-nav-overlay');
  if (!toggleBtn || !overlay) return;

  toggleBtn.addEventListener('click', () => {
    const isActive = overlay.classList.contains('active');
    if (isActive) {
      overlay.classList.remove('active');
      toggleBtn.setAttribute('aria-expanded', 'false');
    } else {
      overlay.classList.add('active');
      toggleBtn.setAttribute('aria-expanded', 'true');
    }
  });

  // Close menu on link click
  const mobileLinks = overlay.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      overlay.classList.remove('active');
    });
  });
}

// Desktop Custom Cursor
function initCustomCursor() {
  // Disable on touch / mobile devices
  if ('ontouchstart' in window || window.innerWidth <= 1024) return;

  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  const cursorDot = document.createElement('div');
  cursorDot.className = 'custom-cursor-dot';
  
  document.body.appendChild(cursor);
  document.body.appendChild(cursorDot);

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });

  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover targets
  const interactiveElements = document.querySelectorAll('a, button, input, select, textarea, .glass-card');
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

// Toast Notification System
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast-item toast-${type}`;
  
  const icon = type === 'success' ? '✓' : (type === 'error' ? '✕' : 'ℹ');
  toast.innerHTML = `<span style="font-weight:bold; color: var(--accent-cyan);">${icon}</span> <span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(40px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Custom Dark Confirmation Modal (Replaces browser confirm())
function showConfirmModal(title, message, onConfirm) {
  let backdrop = document.querySelector('#confirm-modal-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'confirm-modal-backdrop';
    backdrop.className = 'modal-custom-backdrop';
    backdrop.innerHTML = `
      <div class="modal-custom-content confirm-box">
        <h4 class="section-title mb-2" id="confirm-title" style="font-size:1.4rem;"></h4>
        <p class="text-secondary mb-4" id="confirm-msg" style="font-size:0.95rem;"></p>
        <div class="d-flex justify-content-center gap-3">
          <button id="confirm-btn-cancel" class="btn-secondary-custom" style="padding:0.6rem 1.4rem;">Cancel</button>
          <button id="confirm-btn-ok" class="btn-primary-custom" style="padding:0.6rem 1.4rem; background: #ef4444;">Delete</button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);
  }

  document.getElementById('confirm-title').innerText = title;
  document.getElementById('confirm-msg').innerText = message;

  backdrop.classList.add('active');

  const btnOk = document.getElementById('confirm-btn-ok');
  const btnCancel = document.getElementById('confirm-btn-cancel');

  const cleanup = () => {
    backdrop.classList.remove('active');
    btnOk.replaceWith(btnOk.cloneNode(true));
    btnCancel.replaceWith(btnCancel.cloneNode(true));
  };

  document.getElementById('confirm-btn-ok').addEventListener('click', () => {
    cleanup();
    if (onConfirm) onConfirm();
  });

  document.getElementById('confirm-btn-cancel').addEventListener('click', () => {
    cleanup();
  });
}

// Global Admin Shortcut
function initAdminGlobalShortcut() {
  document.addEventListener('keydown', (e) => {
    // Ctrl + Shift + A triggers Admin CMS
    if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
      e.preventDefault();
      if (typeof openAdminModal === 'function') {
        openAdminModal();
      }
    }
  });
}
