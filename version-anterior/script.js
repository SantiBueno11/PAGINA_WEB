// Pantalla de carga (Intro)
window.addEventListener("load", () => {
  const intro = document.getElementById("intro");
  if (intro) {
    setTimeout(() => {
      intro.style.opacity = "0";
      setTimeout(() => intro.style.display = "none", 800);
    }, 2000); // Duración de la intro
  }
});

// NUEVO: Lógica para mostrar servicios (pestañas)
function showService(serviceId) {
  // Ocultar todos los contenidos
  const contents = document.querySelectorAll('.service-content');
  contents.forEach(content => {
    content.classList.remove('active');
  });

  // Desactivar todos los botones
  const buttons = document.querySelectorAll('.service-btn');
  buttons.forEach(button => {
    button.classList.remove('active');
  });

  // Mostrar el contenido seleccionado
  const activeContent = document.getElementById(serviceId + '-content');
  if (activeContent) {
    activeContent.classList.add('active');
  }

  // Activar el botón seleccionado
  const activeButton = document.getElementById('btn-' + serviceId);
  if (activeButton) {
    activeButton.classList.add('active');
  }
}

// CORREGIDO: Lógica para mostrar botón 'Subir'
const btnUp = document.getElementById("btnUp");
if (btnUp) {
  window.addEventListener('scroll', () => {
    // Usamos 'flex' porque así lo definimos en el CSS
    btnUp.style.display = window.scrollY > 400 ? "flex" : "none"; 
  });
}

// Función para subir (usada en el HTML)
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// CORREGIDO Y AMPLIADO: Cambio de idioma
function cambiarIdioma() {
  const lang = document.getElementById("language").value;

  const textos = {
    es: {
      titulo: "Lanzamiento Web",
      subtitulo: "Páginas web profesionales para emprendedores y pequeños negocios",
      sobre: "Sobre mí",
      desc: "¡Hola! Soy <strong>Santiago Bueno</strong>, tengo <strong>23 años</strong> y actualmente estoy estudiando la carrera de <strong>Tecnicatura Universitaria en Desarrollo de Software</strong>. Me apasiona crear páginas web modernas, funcionales y adaptadas a las necesidades de cada cliente. Busco ayudar a emprendedores y negocios a construir su presencia digital de una manera profesional y atractiva.",
      servicios: "Mis Servicios",
      paquetes: "Mis Paquetes",
      // (Nuevos placeholders)
      videoTitulo: "Edición de Video Profesional",
      videoDesc: "Servicios de edición de video para redes sociales, YouTube o eventos. ¡Próximamente más detalles y precios!",
      flyerTitulo: "Diseño Gráfico y Branding",
      flyerDesc: "Creación de logos, flyers, banners y todo lo que necesitas para la identidad visual de tu marca. ¡Próximamente más detalles y precios!"
    },
    en: {
      titulo: "Web Launch",
      subtitulo: "Professional websites for entrepreneurs and small businesses",
      sobre: "About Me",
      desc: "Hi! I’m <strong>Santiago Bueno</strong>, <strong>23 years old</strong>, and I am currently studying <strong>Software Development</strong>. I am passionate about creating modern, functional websites tailored to each client's needs. I aim to help entrepreneurs and businesses build their digital presence in a professional and attractive way.",
      servicios: "My Services",
      paquetes: "My Packages",
      // (Nuevos placeholders)
      videoTitulo: "Professional Video Editing",
      videoDesc: "Video editing services for social media, YouTube, or events. More details and pricing coming soon!",
      flyerTitulo: "Graphic Design & Branding",
      flyerDesc: "Creation of logos, flyers, banners, and everything you need for your brand's visual identity. More details and pricing coming soon!"
    }
  };

  const t = textos[lang];

  // --- Asignación de textos ---
  // (Usar innerHTML para que respete las etiquetas <strong>)
  setHTML('titulo', t.titulo);
  setHTML('subtitulo', t.subtitulo);
  setHTML('sobre-mi-titulo', t.sobre);
  setHTML('sobre-mi-descripcion', t.desc);
  setHTML('servicios-titulo', t.servicios);
  setHTML('paquetes-titulo', t.paquetes);

  // (Nuevos placeholders)
  setHTML('video-content-title', t.videoTitulo);
  setHTML('video-content-desc', t.videoDesc);
  setHTML('flyer-content-title', t.flyerTitulo);
  setHTML('flyer-content-desc', t.flyerDesc);
}

// Función auxiliar para asignar texto/HTML de forma segura
function setHTML(id, html) {
  const el = document.getElementById(id);
  if (el) {
    el.innerHTML = html;
  } else {
    // Te avisará en la consola si falta un ID
    console.warn('Elemento no encontrado para traducción:', id);
  }
}


// Lógica del Modal (Sin cambios, pero necesaria)
// (Asumo que tienes funciones para esto, si no, habría que agregarlas)
// Por ejemplo:
/*
let planActual = '';
let urlActual = '';

function abrirModal(plan, url) {
  planActual = plan;
  urlActual = url;
  
  document.getElementById('plan-seleccionado').textContent = plan;
  document.getElementById('modal-confirmacion').style.display = 'block';
}

function cerrarModal() {
  document.getElementById('modal-confirmacion').style.display = 'none';
}

function redirigirAWhatsapp() {
  window.open(urlActual, '_blank');
  cerrarModal();
}
*/