document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const timeline = document.getElementById('timeline');
  const modal = document.getElementById('modal');
  const toggleBtn = document.getElementById('toggle-mode');
  const body = document.body;

  // Theme Toggle
  var initTheme = () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      body.classList.add('dark-theme');
      toggleBtn.textContent = 'Light Mode';
    } else {
      toggleBtn.textContent = 'Dark Mode';
    }
  }

  toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    if (body.classList.contains('dark-theme')) {
      localStorage.setItem('theme', 'dark');
      toggleBtn.textContent = 'Light Mode';
    } else {
      localStorage.setItem('theme', 'light');
      toggleBtn.textContent = 'Dark Mode';
    }
  });

  // Load Events
  var loadEvents = () => {
    fetch('data/events.json')
      .then(response => {
        if (!response.ok) throw new Error('Network error');
        return response.json();
      })
      .then(events => {
        renderEvents(events.sort((a, b) => b.year - a.year));
      })
      .catch(error => {
        console.error('Error loading events:', error);
        timeline.innerHTML = `<p class="error">Error loading events. Please refresh.</p>`;
      });
  }

  // Render Events
  var renderEvents = (events) => {
    timeline.innerHTML = events.map(event => `
      <article data-year="${event.year}" data-category="${event.category}">
        <h2>${event.year}: ${event.title}</h2>
        <figure>
          <img src="${event.imageURL}" alt="${event.title}" loading="lazy">
          <figcaption>${event.category.toUpperCase()}</figcaption>
        </figure>
        <p>${event.description}</p>
        <button class="details-btn">View Details</button>
      </article>
    `).join('');

    // Add event listeners
    document.querySelectorAll('.details-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const event = events.find(e => 
          e.year == this.closest('article').dataset.year && 
          e.title == this.closest('article').querySelector('h2').textContent.split(': ')[1]
        );
        openModal(event);
      });
    });
  }

  // Modal Functions
  var openModal = (event) => {
    modal.innerHTML = `
      <div class="modal-content">
        <button class="modal-close">&times;</button>
        <h2>${event.year}: ${event.title}</h2>
        <img src="${event.imageURL}" alt="${event.title}">
        <p><strong>Category:</strong> ${event.category}</p>
        <p>${event.description}</p>
      </div>
    `;
    modal.classList.add('active');
    
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => e.target === modal && closeModal());
  }

  var closeModal = () => {
    modal.classList.remove('active');
  }

  // Initialize
  initTheme();
  loadEvents();
});