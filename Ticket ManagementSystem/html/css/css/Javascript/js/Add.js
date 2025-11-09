// add.js
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('ticketForm');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const title = document.getElementById('title').value.trim();
    const description = document.getElementById('description').value.trim();
    const priority = document.getElementById('priority').value;
    const status = document.getElementById('status').value;

    if (!title || !description) {
      alert('Please fill in all required fields.');
      return;
    }

    const ticket = {
      id: Date.now().toString(),
      title,
      description,
      priority,
      status,
      createdAt: new Date().toLocaleString()
    };

    const tickets = JSON.parse(localStorage.getItem('tickets')) || [];
    tickets.unshift(ticket); // newest first
    localStorage.setItem('tickets', JSON.stringify(tickets));

    // simple feedback and redirect
    alert('Ticket added successfully!');
    window.location.href = 'index.html';
  });
});
