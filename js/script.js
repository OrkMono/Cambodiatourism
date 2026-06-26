// JavaScript for page interactions and UI enhancements
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
const themeToggleButtons = document.querySelectorAll('.theme-toggle');
const backToTop = document.getElementById('backToTop');
const loader = document.getElementById('loader');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const destinationSearch = document.getElementById('destinationSearch');
const categoryFilter = document.getElementById('categoryFilter');
const destinationGrid = document.getElementById('destinationGrid');
const galleryGrid = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const sliderTrack = document.getElementById('sliderTrack');
const sliderDots = document.getElementById('sliderDots');

// Toggle mobile navigation menu
if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });

  // Close menu when a link is clicked
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.main-nav') && !e.target.closest('.nav-toggle')) {
      mainNav.classList.remove('open');
    }
  });
}

const setActiveNav = () => {
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a').forEach(link => {
    const linkHref = link.getAttribute('href');
    link.classList.toggle('active', linkHref === currentPage || (linkHref === 'index.html' && currentPage === ''));
  });
};

setActiveNav();

// Prevent body scroll when mobile menu is open
if (mainNav && navToggle) {
  const observer = new MutationObserver(() => {
    if (mainNav.classList.contains('open')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  });
  observer.observe(mainNav, { attributes: true, attributeFilter: ['class'] });
}

// Dark/light mode toggle with saved preference
const applyTheme = mode => {
  document.body.classList.toggle('dark-mode', mode === 'dark');
  themeToggleButtons.forEach(button => {
    button.textContent = mode === 'dark' ? 'Light' : 'Dark';
  });
};

const savedTheme = localStorage.getItem('ctPortalTheme') || 'light';
applyTheme(savedTheme);

themeToggleButtons.forEach(button => {
  button.addEventListener('click', () => {
    const activeTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
    localStorage.setItem('ctPortalTheme', activeTheme);
    applyTheme(activeTheme);
  });
});

// Back to top button
if (backToTop) {
  window.addEventListener('scroll', () => {
    backToTop.style.display = window.scrollY > 400 ? 'flex' : 'none';
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Hide loader after page load
window.addEventListener('load', () => {
  if (loader) {
    loader.style.display = 'none';
  }
});

// Contact form validation
if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !subject || !message) {
      formStatus.textContent = 'Please fill out all fields before submitting.';
      formStatus.style.color = '#d64045';
      return;
    }

    formStatus.textContent = 'Message sent successfully. Thank you!';
    formStatus.style.color = '#0d3c6f';
    contactForm.reset();
  });
}

// Search and filter for destinations page
if (destinationSearch && categoryFilter && destinationGrid) {
  const cards = Array.from(destinationGrid.querySelectorAll('.destination-card'));

  const filterDestinations = () => {
    const searchValue = destinationSearch.value.toLowerCase().trim();
    const activeCategory = categoryFilter.querySelector('.active')?.dataset.category || 'all';

    cards.forEach(card => {
      const title = card.dataset.title.toLowerCase();
      const category = card.dataset.category;
      const matchesSearch = title.includes(searchValue);
      const matchesCategory = activeCategory === 'all' || category === activeCategory;
      card.style.display = matchesSearch && matchesCategory ? 'block' : 'none';
    });
  };

  destinationSearch.addEventListener('input', filterDestinations);

  categoryFilter.addEventListener('click', event => {
    const button = event.target.closest('.filter-button');
    if (!button) return;
    categoryFilter.querySelectorAll('.filter-button').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    filterDestinations();
  });
}

// Gallery lightbox interactions
if (galleryGrid && lightbox && lightboxClose && lightboxImage) {
  galleryGrid.addEventListener('click', event => {
    const item = event.target.closest('.gallery-item');
    if (!item) return;
    const src = item.dataset.src;
    if (!src) return;
    lightboxImage.src = src;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImage.src = '';
  };

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
}

// Slider for homepage
if (sliderTrack && sliderDots) {
  const slides = Array.from(sliderTrack.children);
  let currentSlide = 0;

  const createDots = () => {
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.className = 'slider-dot';
      dot.type = 'button';
      dot.addEventListener('click', () => {
        currentSlide = index;
        updateSlider();
      });
      sliderDots.appendChild(dot);
    });
  };

  const updateSlider = () => {
    sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    sliderDots.querySelectorAll('.slider-dot').forEach((dot, index) => {
      dot.classList.toggle('active', index === currentSlide);
    });
  };

  createDots();
  updateSlider();
  setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlider();
  }, 5000);
}
