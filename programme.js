  
       // Animation au scroll
document.addEventListener('DOMContentLoaded', function() {
    // Animation des éléments au défilement
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const fadeInOnScroll = function() {
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('visible');
            }
        });
    };
    
    // Vérifier au chargement
    fadeInOnScroll();
    
    // Vérifier au défilement
    window.addEventListener('scroll', fadeInOnScroll);
    
    // Animation des cartes au survol
    const cards = document.querySelectorAll('.programme-card-elegant, .agenda-card, .special-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 20px 40px rgba(26, 35, 126, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'var(--card-shadow)';
        });
    });
    
    // Smooth scroll pour les ancres
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Éléments pour l'agenda
    const agendaNavItems = document.querySelectorAll('.agenda-nav-item');
    const agendaDayCards = document.querySelectorAll('.agenda-day-cards');
    const showAllAgendaBtn = document.getElementById('showAllAgenda');
    let allAgendaVisible = false;
    
    // Navigation par jour
    agendaNavItems.forEach(item => {
        item.addEventListener('click', function() {
            // Si tout l'agenda est visible, on le masque d'abord
            if (allAgendaVisible) {
                toggleAllAgenda();
            }
            
            // Mettre à jour la navigation
            agendaNavItems.forEach(navItem => {
                navItem.classList.remove('active');
            });
            this.classList.add('active');
            
            // Afficher les cartes du jour sélectionné
            const selectedDay = this.getAttribute('data-day');
            
            agendaDayCards.forEach(cardGroup => {
                if (cardGroup.classList.contains(selectedDay + '-day')) {
                    cardGroup.classList.remove('d-none');
                } else {
                    cardGroup.classList.add('d-none');
                }
            });
        });
    });
    
    // Fonction pour afficher/masquer tout l'agenda
    function toggleAllAgenda() {
        if (!allAgendaVisible) {
            // Afficher toutes les cartes
            agendaDayCards.forEach(cardGroup => {
                cardGroup.classList.remove('d-none');
            });
            
            // Désactiver la navigation
            agendaNavItems.forEach(navItem => {
                navItem.classList.remove('active');
            });
            
            // Mettre à jour le bouton
            showAllAgendaBtn.innerHTML = '<i class="fas fa-times me-2"></i>Masquer l\'agenda complet';
            allAgendaVisible = true;
        } else {
            // Revenir à l'affichage par défaut (Lundi)
            agendaDayCards.forEach(cardGroup => {
                if (cardGroup.classList.contains('lundi-day')) {
                    cardGroup.classList.remove('d-none');
                } else {
                    cardGroup.classList.add('d-none');
                }
            });
            
            // Réactiver la navigation du lundi
            agendaNavItems.forEach(navItem => {
                navItem.classList.remove('active');
                if (navItem.getAttribute('data-day') === 'lundi') {
                    navItem.classList.add('active');
                }
            });
            
            // Mettre à jour le bouton
            showAllAgendaBtn.innerHTML = '<i class="fas fa-calendar-alt me-2"></i>Voir l\'agenda complet de la semaine';
            allAgendaVisible = false;
        }
        
        // Animation de pulse sur le bouton
        showAllAgendaBtn.classList.add('btn-pulse');
        setTimeout(() => {
            showAllAgendaBtn.classList.remove('btn-pulse');
        }, 300);
    }
    
    // Événement sur le bouton "Voir l'agenda complet"
    if (showAllAgendaBtn) {
        showAllAgendaBtn.addEventListener('click', toggleAllAgenda);
    }
    
    // Style pour l'animation du bouton
    const style = document.createElement('style');
    style.textContent = `
        .btn-pulse {
            animation: pulse 0.3s ease;
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);
});
    
    // Bouton "Retour en haut"
    document.getElementById('backToTop').addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });