// Smooth scroll behavior and simple form handling.

document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('.contact-form');

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      // Simple feedback after submit: in a real site this would send to a backend.
      alert('Ташаккур! Паёми шумо қабул шуд. Мо зуд посух хоҳем дод.');
      form.reset();
    });
  }

  // Add intersection animations for visible sections.
  const revealElements = document.querySelectorAll('section, .service-card, .feature-card, .contact-form, .visual-card');
  const observerOptions = {
    threshold: 0.15,
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach((element) => revealObserver.observe(element));
});
