// JavaScript para Videojuegos y Futuro

// Función para inicializar cuando el documento esté listo
document.addEventListener('DOMContentLoaded', function() {
  
  // Smooth scroll para enlaces internos
  const internalLinks = document.querySelectorAll('a[href^="#"]');
  
  internalLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        // Calcular posición considerando el navbar fijo
        const navbarHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = targetElement.offsetTop - navbarHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // Efecto de scroll para el navbar
  window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 100) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  });
  
  // Animación para elementos al hacer scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
      }
    });
  }, observerOptions);
  
  // Observar elementos para animación
  const elementsToAnimate = document.querySelectorAll('.card, h1, h2, .lead');
  elementsToAnimate.forEach(el => {
    observer.observe(el);
  });
  
  // Actualizar año en el footer
  const currentYear = new Date().getFullYear();
  const footerYear = document.querySelector('footer p');
  if (footerYear) {
    footerYear.textContent = footerYear.textContent.replace('2025', currentYear);
  }
  
  // Preload de imágenes para mejor experiencia
  function preloadImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
      const src = img.getAttribute('src');
      if (src) {
        const image = new Image();
        image.src = src;
      }
    });
  }
  
  preloadImages();
  
  // Mensaje de consola divertido
  console.log(`
    ¡Bienvenido a Videojuegos y Futuro!
    ¿Listo para explorar el futuro de los videojuegos?
  `);
});