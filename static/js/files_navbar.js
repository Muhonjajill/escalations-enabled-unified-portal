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



 

