// 1. MENÚ MÓVIL 
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
mobileMenuBtn.addEventListener('click', () => {
mobileMenu.classList.toggle('hidden');
});

mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});


}

// 2. HERO SLIDER (CARRUSEL)
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('prev-slide');
const nextBtn = document.getElementById('next-slide');
let currentSlide = 0;
let slideInterval;

function showSlide(index) {
slides.forEach((slide, i) => {
if (i === index) {
slide.classList.remove('opacity-0');
slide.classList.add('opacity-100');
} else {
slide.classList.remove('opacity-100');
slide.classList.add('opacity-0');
}
});

dots.forEach((dot, i) => {
    if (i === index) {
        dot.classList.add('bg-white', 'w-8');
        dot.classList.remove('bg-white/50', 'w-3');
    } else {
        dot.classList.remove('bg-white', 'w-8');
        dot.classList.add('bg-white/50', 'w-3');
    }
});
currentSlide = index;


}

function nextSlide() {
let next = (currentSlide + 1) % slides.length;
showSlide(next);
}

function prevSlide() {
let prev = (currentSlide - 1 + slides.length) % slides.length;
showSlide(prev);
}

function startAutoplay() {
slideInterval = setInterval(nextSlide, 5000);
}

function stopAutoplay() {
clearInterval(slideInterval);
}

if (nextBtn && prevBtn && slides.length > 0) {
nextBtn.addEventListener('click', () => {
stopAutoplay();
nextSlide();
startAutoplay();
});

prevBtn.addEventListener('click', () => {
    stopAutoplay();
    prevSlide();
    startAutoplay();
});

dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
        stopAutoplay();
        const index = parseInt(e.target.getAttribute('data-index'));
        showSlide(index);
        startAutoplay();
    });
});

startAutoplay();


}

// 3. FILTROS DE GALERÍA
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
btn.addEventListener('click', () => {
filterBtns.forEach(b => {
b.classList.remove('active', 'bg-[#E69C24]', 'text-white');
b.classList.add('bg-white', 'text-gray-700');
});
btn.classList.add('active', 'bg-[#E69C24]', 'text-white');
btn.classList.remove('bg-white', 'text-gray-700');

    const filter = btn.getAttribute('data-filter');

    galleryItems.forEach(item => {
        if (filter === 'all' || item.classList.contains(filter)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
});


});

// 4. MODALS & LIGHTBOX
function openCourseModal(title, description) {
document.getElementById('modal-title').innerText = title;
document.getElementById('modal-subtitle').innerText = 'Curso Informal / Taller';
document.getElementById('modal-body').innerText = description;
const modal = document.getElementById('general-modal');
modal.classList.remove('hidden');
modal.classList.add('flex');
}

function openNewsModal(title, date, content) {
document.getElementById('modal-title').innerText = title;
document.getElementById('modal-subtitle').innerText = 'Publicado el ' + date;
document.getElementById('modal-body').innerText = content;
const modal = document.getElementById('general-modal');
modal.classList.remove('hidden');
modal.classList.add('flex');
}

function openLightbox(imgSrc, caption) {
document.getElementById('lightbox-img').src = imgSrc;
document.getElementById('lightbox-caption').innerText = caption;
const modal = document.getElementById('lightbox-modal');
modal.classList.remove('hidden');
modal.classList.add('flex');
}

function closeModal(modalId) {
const modal = document.getElementById(modalId);
modal.classList.add('hidden');
modal.classList.remove('flex');
}

// 5. FORMULARIO DE CONTACTO
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
      event.preventDefault();

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando mensaje...';
      }

      // REEMPLAZA ESTAS DOS VARIABLES CON TUS CLAVES OBTENIDAS
      const serviceID = 'service_36ynz3k';
      const templateID = 'template_amxfvos';

      emailjs.sendForm(serviceID, templateID, this)
        .then(() => {
          alert('¡Gracias! Tu mensaje ha sido enviado exitosamente.');
          contactForm.reset();
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Enviar Mensaje';
          }
        }, (error) => {
          alert('Ocurrió un error al enviar el mensaje. Inténtalo de nuevo.');
          console.error('Error en EmailJS:', error);
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Enviar Mensaje';
          }
        });
    });
  }
});

// 6. SCROLL TO TOP
function scrollToTop() {
window.scrollTo({
top: 0,
behavior: 'smooth'
});
}

/* JS de Oferta*/

document.addEventListener('DOMContentLoaded', () => {
  // 1. Menú Móvil
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // 2. Botón Volver Arriba
  const backToTopBtn = document.getElementById('back-to-top');

  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.remove('hidden');
      } else {
        backToTopBtn.classList.add('hidden');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 3. Buscador en oferta.html
  const searchInput = document.getElementById('course-search');
  const courseCards = document.querySelectorAll('.course-card');

  if (searchInput && courseCards.length > 0) {
    searchInput.addEventListener('keyup', (e) => {
      const term = e.target.value.toLowerCase();
      courseCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const desc = card.querySelector('p').textContent.toLowerCase();
        if (title.includes(term) || desc.includes(term)) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  // 1. Menú Móvil
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // 2. Botón Volver Arriba
  const backToTopBtn = document.getElementById('back-to-top');

  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.remove('hidden');
      } else {
        backToTopBtn.classList.add('hidden');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});

// 3. Funciones del Visor de PDF (Marco Legal)
function openPdfModal(title, pdfPath) {
  const modal = document.getElementById('pdf-modal');
  const modalTitle = document.getElementById('pdf-modal-title');
  const iframe = document.getElementById('pdf-iframe');

  if (modal && modalTitle && iframe) {
    modalTitle.textContent = title;
    // Oculta barras de herramientas, botón de impresión y descarga del navegador
    iframe.src = pdfPath + '#toolbar=0&navpanes=0&scrollbar=0';
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Evita scroll de fondo
  }
}

function closePdfModal() {
  const modal = document.getElementById('pdf-modal');
  const iframe = document.getElementById('pdf-iframe');

  if (modal && iframe) {
    modal.classList.add('hidden');
    iframe.src = ''; // Limpia el visor al cerrar
    document.body.style.overflow = 'auto';
  }
}

// Bloquear atajos de teclado para guardar/imprimir cuando el modal está abierto
document.addEventListener('keydown', function(e) {
  const modal = document.getElementById('pdf-modal');
  if (modal && !modal.classList.contains('hidden')) {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'p' || e.key === 's')) {
      e.preventDefault();
      alert('La descarga e impresión del documento están restringidas.');
    }
  }
});

/* Se agrega de */

// Modal emergente de Inscripciones Abiertas
  const promoModal = document.getElementById('promo-modal');
  const closePromoBtn = document.getElementById('close-promo-btn');
  const promoImgLink = document.getElementById('promo-img-link');

  if (promoModal && closePromoBtn) {
    // Bloquear scroll del fondo mientras el anuncio está abierto
    document.body.style.overflow = 'hidden';

    const cerrarAnuncio = () => {
      promoModal.classList.add('hidden');
      document.body.style.overflow = 'auto'; // Restaura la navegación normal
    };

    // Cerrar al hacer clic en la 'X'
    closePromoBtn.addEventListener('click', cerrarAnuncio);

    // Cerrar si el usuario hace clic en la imagen para ir a contacto
    if (promoImgLink) {
      promoImgLink.addEventListener('click', cerrarAnuncio);
    }

    // Cerrar si hace clic en el fondo oscuro fuera de la imagen
    promoModal.addEventListener('click', (e) => {
      if (e.target === promoModal) {
        cerrarAnuncio();
      }
    });
}
