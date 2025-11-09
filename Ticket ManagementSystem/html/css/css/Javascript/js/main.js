// main.js
document.addEventListener('DOMContentLoaded', () => {
  const ticketList = document.getElementById('ticketList');
  const noTickets = document.getElementById('noTickets');
  const searchInput = document.getElementById('searchInput');
  const filterStatus = document.getElementById('filterStatus');

  function getTickets() {
    return JSON.parse(localStorage.getItem('tickets')) || [];
  }

  function saveTickets(tickets) {
    localStorage.setItem('tickets', JSON.stringify(tickets));
  }

  function renderTickets() {
    const tickets = getTickets();
    const query = searchInput.value.trim().toLowerCase();
    const statusFilter = filterStatus.value;

    const filtered = tickets.filter(t => {
      const matchesQuery = t.title.toLowerCase().includes(query) || t.description.toLowerCase().includes(query) || t.id.includes(query);
      const matchesStatus = statusFilter === 'all' ? true : t.status === statusFilter;
      return matchesQuery && matchesStatus;
    });

    ticketList.innerHTML = '';
    if (filtered.length === 0) {
      noTickets.style.display = 'block';
      return;
    }
    noTickets.style.display = 'none';

    filtered.forEach((ticket, index) => {
      const tr = document.createElement('tr');

      const statusClass = ticket.status === 'Open' ? 'status-open' :
                          ticket.status === 'In Progress' ? 'status-progress' : 'status-closed';

      tr.innerHTML = `
        <td>${ticket.id}</td>
        <td>
          <strong>${escapeHtml(ticket.title)}</strong>
          <div class="muted small">${escapeHtml(ticket.description.substring(0, 80))}${ticket.description.length>80 ? '...' : ''}</div>
        </td>
        <td>${escapeHtml(ticket.priority)}</td>
        <td><span class="status-badge ${statusClass}">${escapeHtml(ticket.status)}</span></td>
        <td>${escapeHtml(ticket.createdAt)}</td>
        <td>
          <button class="inline btn-edit" data-id="${ticket.id}">Edit</button>
          <button class="inline btn-delete" data-index="${index}">Delete</button>
        </td>
      `;
      ticketList.appendChild(tr);
    });
  }

  // basic XSS guard for demo
  function escapeHtml(text){
    return text.replace(/[&<>"'`=\/]/g, function (s) {
      return ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
        '/': '&#x2F;',
        '`': '&#x60;',
        '=': '&#x3D;'
      })[s];
    });
  }

  // Delete handler (by index in filtered list)
  ticketList.addEventListener('click', (e) => {
    if (e.target.matches('.btn-delete')) {
      if (!confirm('Delete this ticket?')) return;
      // find real index by id (safer)
      const idx = parseInt(e.target.getAttribute('data-index'), 10);
      // we must map filtered index to actual index in stored array
      const all = getTickets();
      const query = searchInput.value.trim().toLowerCase();
      const statusFilter = filterStatus.value;

      const filtered = all.filter(t => {
        const matchesQuery = t.title.toLowerCase().includes(query) || t.description.toLowerCase().includes(query) || t.id.includes(query);
        const matchesStatus = statusFilter === 'all' ? true : t.status === statusFilter;
        return matchesQuery && matchesStatus;
      });

      const toDelete = filtered[idx];
      if (!toDelete) return;

      const newAll = all.filter(t => t.id !== toDelete.id);
      saveTickets(newAll);
      renderTickets();
    }

    if (e.target.matches('.btn-edit')) {
      const id = e.target.getAttribute('data-id');
      localStorage.setItem('editTicketId', id);
      window.location.href = 'edit-ticket.html';
    }
  });

  // Search & filter handlers
  searchInput.addEventListener('input', renderTickets);
  filterStatus.addEventListener('change', renderTickets);

  // initial render
  renderTickets();
});
