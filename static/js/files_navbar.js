document.addEventListener("DOMContentLoaded", function () {
  // Profile dropdown toggle
  const userProfile = document.getElementById('userProfile');
  if (userProfile) {
    userProfile.addEventListener('click', function (e) {
      this.classList.toggle('active');
      e.stopPropagation();
    });

    window.addEventListener('click', function (e) {
      if (!userProfile.contains(e.target)) {
        userProfile.classList.remove('active');
      }
    });
  }

  // Sidebar toggle (hamburger)
  const hamburger = document.getElementById('hamburger');
  const sidebarToggle = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('sidebar');

  const toggleSidebar = () => {
    if (sidebar) sidebar.classList.toggle('active');
  };

  if (hamburger) {
    hamburger.addEventListener('click', toggleSidebar);
  }

  if (sidebarToggle) {
    sidebarToggle.addEventListener('click', toggleSidebar);
  }

  // Navbar search input (Enter key redirect)
  const searchInput = document.getElementById('navbarSearchInput');
  if (searchInput) {
    searchInput.addEventListener('keypress', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        const query = searchInput.value.trim();
        if (query !== '') {
          window.location.href = `/search/?q=${encodeURIComponent(query)}`;
        }
      }
    });
  }
});

// Safer URL: ws for http, wss for https
const wsScheme = window.location.protocol === "https:" ? "wss" : "ws";
const escalationSocket = new WebSocket(`${wsScheme}://${window.location.host}/ws/escalations/`);

function renderEscalations(tickets) {
  const countEl = document.getElementById("notificationCount");
  const listEl  = document.getElementById("notificationsList");

  if (!countEl || !listEl) return; // navbar not present on this page

  countEl.textContent = tickets.length;
  countEl.style.display = tickets.length > 0 ? "inline-block" : "none";

  listEl.innerHTML = "";
  if (tickets.length === 0) {
    listEl.innerHTML = `<li class="dropdown-item text-muted">No escalations</li>`;
    return;
  }

  tickets.forEach(t => {
    const div = document.createElement("div");
    div.classList.add("notification-item");
    div.innerHTML = `
      <a class="dropdown-item" href="/tickets/${t.id}/">
        #${t.id} - ${t.title}<br>
        <small>${t.priority} | ${t.escalated_at}</small>
      </a>
    `;
    listEl.appendChild(div);
  });
}


escalationSocket.onmessage = (e) => {
  const data = JSON.parse(e.data);
  if (data.tickets) renderEscalations(data.tickets);
};

escalationSocket.onclose = () => {
  console.error("WebSocket closed unexpectedly");
};

// Simple dropdown toggle
const bell = document.getElementById("notificationBell");
const menu = document.getElementById("notificationsDropdown");
if (bell && menu) {
  bell.addEventListener("click", () => {
    menu.classList.toggle("show"); // make sure your CSS shows .show
  });
}



 

