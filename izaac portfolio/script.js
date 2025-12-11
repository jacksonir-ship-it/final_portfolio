// DARK/LIGHT MODE TOGGLE
const modeToggle = document.getElementById('modeToggle');

modeToggle.addEventListener('click', function () {
  document.body.classList.toggle('light-mode');
});

// PROJECT FILTERS
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const filter = button.getAttribute('data-filter');

    // update active button style
    filterButtons.forEach(function (btn) {
      btn.classList.remove('active');
    });
    button.classList.add('active');

    // show / hide cards
    projectCards.forEach(function (card) {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category.includes(filter)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// CONTACT FORM VALIDATION
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', function (event) {
  event.preventDefault(); // stop the page from reloading

  const nameValue = document.getElementById('name').value.trim();
  const emailValue = document.getElementById('emailInput').value.trim();
  const messageValue = document.getElementById('message').value.trim();

  if (nameValue === '' || emailValue === '' || messageValue === '') {
    formStatus.textContent = 'Please fill out all fields before sending.';
    formStatus.style.color = 'red';
  } else {
    formStatus.textContent = 'Thanks, ' + nameValue + '! Your message has been recorded for this project.';
    formStatus.style.color = 'lightgreen';
    contactForm.reset();
  }
});

// FOOTER YEAR
const yearSpan = document.getElementById('year');
if (yearSpan) {
  const currentYear = new Date().getFullYear();
  yearSpan.textContent = currentYear;
}
