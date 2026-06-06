// ── Navbar scroll effect ──
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// ── Mobile menu ──
const hamburger = document.querySelector('.nav-hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileClose = document.querySelector('.mobile-close');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => mobileMenu.classList.add('open'));
}
if (mobileClose && mobileMenu) {
  mobileClose.addEventListener('click', () => mobileMenu.classList.remove('open'));
}
if (mobileMenu) {
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });
}

// ── Active nav link ──
function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === page || (page === '' && href === 'index.html'));
  });
}
setActiveNav();

// ── Shop filters ──
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    productCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = '';
        requestAnimationFrame(() => card.style.opacity = '1');
      } else {
        card.style.opacity = '0';
        setTimeout(() => card.style.display = 'none', 200);
      }
    });
  });
});

// ── Enquire buttons ──
const cartBtns = document.querySelectorAll('.btn-cart');
cartBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.closest('.product-card')?.querySelector('.product-name')?.textContent || 'a gown';
    const msg = encodeURIComponent(`Hi, I'm interested in "${name}" from Glory Couture. I'd like to enquire about it.`);
    window.open(`https://wa.me/2348074804305?text=${msg}`, '_blank');
  });
});

// ── EmailJS config ──
const EMAILJS_SERVICE  = 'service_rau599w';
const EMAILJS_TEMPLATE = 'template_smmi30e';
const EMAILJS_KEY      = 'AfHVBe0_7xzfId4xC';

// ── Booking form ──
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
  bookingForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn = bookingForm.querySelector('.form-submit');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    const data = new FormData(bookingForm);
    const params = {
      from_name:        `${data.get('firstName')} ${data.get('lastName')}`,
      from_email:       data.get('email'),
      phone:            data.get('phone') || 'Not provided',
      service_type:     data.get('service') || 'Not specified',
      preferred_date:   data.get('date') || 'Not specified',
      preferred_time:   data.get('time') || 'Not specified',
      appointment_type: data.get('type') || 'In-Person',
      message:          data.get('notes') || 'No additional notes.',
      subject:          'New Booking Request — Glory Couture',
    };

    emailjs.send(EMAILJS_SERVICE, EMAILJS_TEMPLATE, params, EMAILJS_KEY)
      .then(() => {
        showToast('<strong>Appointment request sent!</strong> We\'ll confirm within 24 hours.');
        bookingForm.reset();
        btn.textContent = 'Request Appointment';
        btn.disabled = false;
      })
      .catch(() => {
        showToast('<strong>Something went wrong.</strong> Please try WhatsApp instead.');
        btn.textContent = 'Request Appointment';
        btn.disabled = false;
      });
  });
}

// ── Contact form ──
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn = contactForm.querySelector('.form-submit');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    const data = new FormData(contactForm);
    const params = {
      from_name:  `${data.get('firstName')} ${data.get('lastName')}`,
      from_email: data.get('email'),
      phone:      data.get('phone') || 'Not provided',
      subject:    data.get('subject') || 'General Enquiry',
      message:    data.get('message'),
    };

    emailjs.send(EMAILJS_SERVICE, EMAILJS_TEMPLATE, params, EMAILJS_KEY)
      .then(() => {
        showToast('<strong>Message received!</strong> We\'ll get back to you shortly.');
        contactForm.reset();
        btn.textContent = 'Send Message';
        btn.disabled = false;
      })
      .catch(() => {
        showToast('<strong>Something went wrong.</strong> Please try WhatsApp instead.');
        btn.textContent = 'Send Message';
        btn.disabled = false;
      });
  });
}

// ── Toast ──
function showToast(html) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = html;
  toast.classList.add('show');
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.remove('show'), 4000);
}

// ── Admin image overrides ──
(function () {
  try {
    const ov = JSON.parse(localStorage.getItem('gc-img-overrides') || '{}');
    Object.entries(ov).forEach(([id, src]) => {
      const el = document.querySelector(`[data-image-id="${id}"]`);
      if (el) el.src = src;
    });
  } catch (e) {}
})();

// ── Fade-in on scroll ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .product-card, .testimonial-card, .gallery-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
