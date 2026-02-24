// // ==============================
// // Membership Toggle - Main Page
// // (reveal/hide description)
// // ==============================
// function toggleDesc(id, btn) {
//   const desc = document.getElementById(id);
//   const isOpen = desc.classList.contains('show');

//   // Close all first
//   document.querySelectorAll('.mem-card-desc').forEach(d => d.classList.remove('show'));
//   document.querySelectorAll('.mem-toggle-btn').forEach(b => {
//     b.classList.remove('active');
//     b.innerHTML = 'Learn More <i class="bi bi-chevron-down ms-1"></i>';
//   });

//   // If it was closed, open it
//   if (!isOpen) {
//     desc.classList.add('show');
//     btn.classList.add('active');
//     btn.innerHTML = 'Hide Details <i class="bi bi-chevron-up ms-1"></i>';
//   }
// }

// // ==============================
// // Membership Toggle - Phone Mockup
// // (reveal/hide description inside phone)
// // ==============================
// function togglePhoneDesc(id, card) {
//   const desc = document.getElementById(id);
//   const isOpen = desc.classList.contains('show');

//   // Close all phone descs first
//   document.querySelectorAll('.mem-desc').forEach(d => d.classList.remove('show'));

//   // If it was closed, open it
//   if (!isOpen) {
//     desc.classList.add('show');
//   }
// }

// // ==============================
// // Scroll Animations
// // ==============================
// const animatedEls = document.querySelectorAll('[data-animate]');

// const observer = new IntersectionObserver((entries) => {
//   entries.forEach((entry, i) => {
//     if (entry.isIntersecting) {
//       setTimeout(() => {
//         entry.target.classList.add('visible');
//       }, i * 120);
//       observer.unobserve(entry.target);
//     }
//   });
// }, { threshold: 0.12 });

// animatedEls.forEach(el => observer.observe(el));

// // ==============================
// // Navbar Shadow on Scroll
// // ==============================
// window.addEventListener('scroll', () => {
//   const nav = document.getElementById('mainNav');
//   if (window.scrollY > 40) {
//     nav.style.boxShadow = '0 4px 24px rgba(0,0,0,0.5)';
//   } else {
//     nav.style.boxShadow = 'none';
//   }
// });

// // ==============================
// // Join Form Validation & Submit
// // ==============================
// function handleJoin(e) {
//   e.preventDefault();

//   const name       = document.getElementById('joinName').value.trim();
//   const email      = document.getElementById('joinEmail').value.trim();
//   const membership = document.getElementById('joinMembership').value;
//   const success    = document.getElementById('joinSuccess');

//   // Email format check
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   if (!emailRegex.test(email)) {
//     success.classList.remove('d-none');
//     success.style.background = 'rgba(247,95,143,0.12)';
//     success.style.borderColor = 'rgba(247,95,143,0.3)';
//     success.style.color = '#f75f8f';
//     success.textContent = '⚠️ Please enter a valid email address.';
//     return;
//   }

//   // Show success
//   success.classList.remove('d-none');
//   success.style.background   = 'rgba(45,206,137,0.12)';
//   success.style.borderColor  = 'rgba(45,206,137,0.3)';
//   success.style.color        = '#2dce89';
//   success.textContent = `🎉 Welcome ${name}! You've joined the ${membership} Membership. We'll be in touch soon.`;

//   // Reset form
//   e.target.reset();

//   // Scroll to success message
//   success.scrollIntoView({ behavior: 'smooth', block: 'center' });
// }

// // ==============================
// // Smooth Scroll for Nav Links
// // ==============================
// document.querySelectorAll('a[href^="#"]').forEach(link => {
//   link.addEventListener('click', function (e) {
//     const target = document.querySelector(this.getAttribute('href'));
//     if (target) {
//       e.preventDefault();
//       target.scrollIntoView({ behavior: 'smooth' });

//       // Close mobile nav if open
//       const navCollapse = document.getElementById('navMenu');
//       if (navCollapse.classList.contains('show')) {
//         const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
//         if (bsCollapse) bsCollapse.hide();
//       }
//     }
//   });
// });