// Initialisation AOS
AOS.init({
  duration: 1000,
  once: true
});

// ================================
// 🌟 FILTRAGE DES CARTES "À LA UNE"
// ================================
document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.btn-filter');
  const cards = document.querySelectorAll('.featured-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const category = button.dataset.category;

      // Gère la classe "active"
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // Affiche/masque les cartes selon la catégorie
      cards.forEach(card => {
        card.classList.remove('fade-in'); // reset animation

        if (category === 'all' || card.classList.contains(category)) {
          card.style.display = 'block';
          // Forcer le reflow pour rejouer l’animation
          void card.offsetWidth;
          card.classList.add('fade-in');
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
});

// ================================
// 🌟 EFFETS DE SCROLL + BOUTONS
// ================================
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }

  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    if (window.scrollY > 300) {
      backToTopBtn.style.opacity = '1';
      backToTopBtn.style.visibility = 'visible';
    } else {
      backToTopBtn.style.opacity = '0';
      backToTopBtn.style.visibility = 'hidden';
    }
  }
});

// Animation des sections à l’apparition
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('animate-in');
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('section').forEach(section => observer.observe(section));

// ================================
// 🌟 BOUTON "RETOUR EN HAUT"
// ================================
document.addEventListener('DOMContentLoaded', () => {
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', e => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});

// ================================
// 🌟 NEWSLETTER + NOTIFICATIONS
// ================================
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
      <span>${message}</span>
    </div>
  `;

  document.body.appendChild(notification);

  setTimeout(() => notification.classList.add('show'), 10);
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.newsletter-form');
  if (!form) return;

  const input = form.querySelector('input[type="email"]');
  const btn = form.querySelector('button');

  btn.addEventListener('click', () => {
    if (input.value && isValidEmail(input.value)) {
      showNotification('Merci pour votre inscription à la newsletter !', 'success');
      input.value = '';
    } else {
      showNotification('Veuillez entrer une adresse email valide.', 'error');
      input.focus();
    }
  });
});

// ================================
// 🌟 CAROUSEL AUTO-PLAY
// ================================
document.addEventListener('DOMContentLoaded', () => {
  const heroCarousel = document.getElementById('heroCarousel');
  if (heroCarousel) {
    new bootstrap.Carousel(heroCarousel, {
      interval: 8000,
      ride: 'carousel'
    });
  }
});

// ================================
// 🌟 STYLES DES NOTIFICATIONS
// ================================
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
  .notification {
    position: fixed;
    top: 20px;
    right: 20px;
    background-color: #333;
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    z-index: 9999;
    transform: translateX(150%);
    transition: transform 0.3s ease;
    max-width: 350px;
  }

  .notification.show { transform: translateX(0); }

  .notification.success { border-left: 4px solid #28a745; }
  .notification.error { border-left: 4px solid #dc3545; }
  .notification.info { border-left: 4px solid #17a2b8; }

  .notification-content {
    display: flex;
    align-items: center;
  }

  .notification-content i {
    margin-right: 10px;
    font-size: 1.2rem;
  }

  .notification.success i { color: #28a745; }
  .notification.error i { color: #dc3545; }
  .notification.info i { color: #17a2b8; }

  section {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.5s ease, transform 0.5s ease;
  }

  section.animate-in {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(notificationStyles);
