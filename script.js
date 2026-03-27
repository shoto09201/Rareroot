/* ===== RAREROOT HOMEOPATHY — INTERACTIVE SCRIPT ===== */
document.addEventListener('DOMContentLoaded', () => {

  // === Navbar scroll effect ===
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // === Mobile menu ===
  const toggle = document.querySelector('.mobile-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // === Scroll reveal ===
  const revealEls = document.querySelectorAll('.reveal, .reveal-left');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  // === Trust bar counter animation ===
  const counters = document.querySelectorAll('.trust-number');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'));
        const suffix = el.getAttribute('data-suffix') || '';
        let current = 0;
        const increment = Math.ceil(target / 60);
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.innerHTML = current.toLocaleString() + `<span>${suffix}</span>`;
        }, 25);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  // === Testimonial carousel ===
  const track = document.querySelector('.testimonial-track');
  const dots = document.querySelectorAll('.testimonial-dot');
  let currentSlide = 0;
  const totalSlides = dots.length;

  function goToSlide(index) {
    currentSlide = index;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
  }
  dots.forEach((dot, i) => dot.addEventListener('click', () => goToSlide(i)));

  // Auto-advance every 5s
  setInterval(() => {
    goToSlide((currentSlide + 1) % totalSlides);
  }, 5000);

  // === Booking form ===
  const form = document.getElementById('bookingForm');
  const formFields = document.getElementById('formFields');
  const formSuccess = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      formFields.style.display = 'none';
      formSuccess.classList.add('show');
      // Prepare WhatsApp message
      const name = form.querySelector('#patientName').value;
      const phone = form.querySelector('#patientPhone').value;
      const doctor = form.querySelector('#preferredDoctor').value;
      const condition = form.querySelector('#condition').value;
      const date = form.querySelector('#preferredDate').value;
      const msg = encodeURIComponent(
        `New Appointment Request:\nName: ${name}\nPhone: ${phone}\nDoctor: ${doctor}\nCondition: ${condition}\nDate: ${date}`
      );
      // Update WhatsApp confirmation link
      const waLink = document.getElementById('waConfirmLink');
      if (waLink) waLink.href = `https://wa.me/919999999999?text=${msg}`;
    });
  }

  // === Smooth scroll for nav links ===
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // === Hero floating leaves ===
  const hero = document.querySelector('.hero');
  const leaves = ['🍃', '🌿', '☘️', '🌱'];
  for (let i = 0; i < 8; i++) {
    const leaf = document.createElement('span');
    leaf.className = 'hero-leaf';
    leaf.textContent = leaves[i % leaves.length];
    leaf.style.left = (Math.random() * 100) + '%';
    leaf.style.animationDuration = (12 + Math.random() * 10) + 's';
    leaf.style.animationDelay = (Math.random() * 8) + 's';
    leaf.style.fontSize = (16 + Math.random() * 16) + 'px';
    hero.appendChild(leaf);
  }
});
