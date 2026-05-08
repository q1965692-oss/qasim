const form = document.getElementById('contactForm');
const response = document.getElementById('response');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    response.textContent = `Thanks, ${name}! Your message has been received.`;
    form.reset();
});