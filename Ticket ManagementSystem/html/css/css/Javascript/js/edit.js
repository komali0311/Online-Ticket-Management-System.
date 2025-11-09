// edit.js
document.addEventListener('DOMContentLoaded', () => {
  const id = localStorage.getItem('editTicketId');
  const errorEl = document.getElementById('error');
  const form = document.getElementById('editForm');

  if (!id) {
    errorEl.textContent = 'No ticket selected for editing.';
    form.style.display = 'none';
    return;
  }

  const tickets = JSON.parse(localStorage.getItem('tickets')) || [];
  const ticket = tickets.find(t => t.id === id);

  if (!ticket) {
    errorEl.textContent = 'Ticket not found or it might have been deleted.';
    form.style.display = 'none';
    return;
  }

  // populate
  document.getElementById('title').value = ticket.title;
  document.getElementById('description').value = ticket.description;
  document.getElementById('priority').value = ticket.priority;
  document.getElementById('status').value = ticket.status;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    ticket.title = document.getElementById('title').value.trim();
    ticket.description = document.getElementById('description').value.trim();
    ticket.priority = document.getElementById('priority').value;
    ticket.status = document.getElementById('status').value;

    // save
    localStorage.setItem('tickets', JSON.stringify(tickets));
    alert('Ticket updated successfully!');
    localStorage.removeItem('editTicketId');
    window.location.href = 'index.html';
  });
});
