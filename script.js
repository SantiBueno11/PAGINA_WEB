/* =========================================
   CONFIGURACIÓN
========================================= */
const WHATSAPP = "5492645875143"; // Número con código de país (54) + 9 + área sin 0
const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

let currentLang = localStorage.getItem("lang") || "es";

/* =========================================
   INTRO
========================================= */
document.body.classList.add("loading");
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("intro")?.classList.add("hide");
    document.body.classList.remove("loading");
  }, 1600);
});
// Por si el video tarda mucho en cargar, no dejamos la intro trabada
setTimeout(() => {
  document.getElementById("intro")?.classList.add("hide");
  document.body.classList.remove("loading");
}, 4000);

/* =========================================
   NAVBAR
========================================= */
const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const btnUp = document.getElementById("btnUp");

function closeMenu() {
  navLinks.classList.remove("open");
  menuToggle.classList.remove("open");
  navbar.classList.remove("menu-open");
}
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  menuToggle.classList.toggle("open");
  navbar.classList.toggle("menu-open");
});
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 30);
  btnUp.classList.toggle("show", window.scrollY > 500);
}, { passive: true });

btnUp.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Resalta el link de la sección visible
const sections = document.querySelectorAll("header[id], section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.querySelectorAll("a").forEach((a) =>
        a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id && !a.classList.contains("nav-cta"))
      );
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach((s) => sectionObserver.observe(s));

/* =========================================
   PESTAÑAS DE SERVICIOS
========================================= */
document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const id = tab.dataset.tab;
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t === tab));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === "panel-" + id));
  });
});

/* =========================================
   ANIMACIONES AL HACER SCROLL
========================================= */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 80 + "ms";
  revealObserver.observe(el);
});

/* =========================================
   CONTADORES
========================================= */
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = +el.dataset.target;
    const start = performance.now();
    const duration = 1400;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll(".counter").forEach((c) => counterObserver.observe(c));

/* =========================================
   TEXTO QUE SE ESCRIBE SOLO
========================================= */
const typedWords = {
  es: ["emprendedores.", "comercios.", "profesionales.", "tu marca."],
  en: ["entrepreneurs.", "local shops.", "professionals.", "your brand."],
};
const typedEl = document.getElementById("typed");
let wordIndex = 0, charIndex = 0, deleting = false;

function typeLoop() {
  const words = typedWords[currentLang];
  const word = words[wordIndex % words.length];
  charIndex += deleting ? -1 : 1;
  typedEl.textContent = word.slice(0, charIndex);

  let delay = deleting ? 45 : 90;
  if (!deleting && charIndex === word.length) { delay = 1800; deleting = true; }
  else if (deleting && charIndex === 0) { deleting = false; wordIndex++; delay = 300; }
  setTimeout(typeLoop, delay);
}
typeLoop();

/* =========================================
   WHATSAPP
========================================= */
document.querySelectorAll(".js-whatsapp").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const plan = link.dataset.plan;
    const msg = currentLang === "es"
      ? (plan ? `¡Hola Santiago! Me interesa el ${plan}. ¿Me pasás más info?` : "¡Hola Santiago! Vi tu página y quiero consultarte por un proyecto.")
      : (plan ? `Hi Santiago! I'm interested in the ${plan}. Can you tell me more?` : "Hi Santiago! I saw your website and I'd like to ask about a project.");
    window.open(waLink(msg), "_blank", "noopener");
  });
});

/* =========================================
   "CONTAME TU IDEA": de los planes al formulario
========================================= */
const contactForm = document.getElementById("contact-form");
const serviceSelect = document.getElementById("form-servicio");
const planRef = document.getElementById("plan-ref");
const planRefName = document.getElementById("plan-ref-name");
let planRefKey = null; // plan que estuvo mirando el cliente (opcional)

function planName(key) {
  const dict = currentLang === "en" ? en : es;
  return dict[key] || "";
}

function showPlanRef() {
  planRef.hidden = !planRefKey;
  if (planRefKey) planRefName.textContent = planName(planRefKey);
}

document.querySelectorAll(".js-idea").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    if (btn.dataset.service) serviceSelect.value = btn.dataset.service;
    planRefKey = btn.dataset.planKey || null;
    showPlanRef();
    document.getElementById("contacto").scrollIntoView({ behavior: "smooth" });
    contactForm.classList.remove("flash");
    setTimeout(() => {
      contactForm.classList.add("flash");
      contactForm.querySelector("textarea").focus({ preventScroll: true });
    }, 700);
  });
});

document.getElementById("plan-ref-clear").addEventListener("click", () => {
  planRefKey = null;
  showPlanRef();
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(contactForm);
  const isEs = currentLang === "es";
  const servicio = serviceSelect.selectedOptions[0].textContent.trim();
  const datos = [
    isEs ? `¡Hola Santiago! Soy ${d.get("nombre")}.` : `Hi Santiago! I'm ${d.get("nombre")}.`,
    d.get("negocio") ? (isEs ? `Mi negocio: ${d.get("negocio")}` : `My business: ${d.get("negocio")}`) : "",
    (isEs ? "Necesito: " : "I need: ") + servicio,
    planRefKey ? (isEs ? `Estuve mirando: ${planName(planRefKey)}` : `I was looking at: ${planName(planRefKey)}`) : "",
  ].filter(Boolean).join("\n");
  const idea = (isEs ? "Mi idea: " : "My idea: ") + d.get("mensaje").trim();
  const cierre = isEs ? "¿Qué plan me recomendás?" : "Which plan would you recommend?";
  window.open(waLink([datos, idea, cierre].join("\n\n")), "_blank", "noopener");
});

/* =========================================
   IDIOMA (ES / EN)
   El español se toma del HTML; acá solo va el inglés.
========================================= */
const en = {
  "nav.inicio": "Home", "nav.sobre": "About", "nav.servicios": "Services", "nav.proceso": "How I work",
  "nav.faq": "FAQ", "nav.contacto": "Contact",
  "hero.badge": "Available for new projects",
  "hero.title1": "Take your business",
  "hero.title2": "online with a website for",
  "hero.sub": "Professional websites, video editing and graphic design for entrepreneurs and small businesses. Fast, tailor-made and fairly priced.",
  "hero.cta1": "See plans", "hero.cta2": "Chat on WhatsApp",
  "stats.servicios": "services in one place", "stats.responsive": "mobile-friendly", "stats.soporte": "days of support (Advanced Plan)",
  "about.eyebrow": "About me", "about.title": "Hi, I'm Santiago 👋",
  "about.p1": "I'm <strong>24 years old</strong> and I'm studying <strong>Software Development</strong> at university. I love building modern, functional websites designed around each client's needs.",
  "about.p2": "My goal is to help entrepreneurs and businesses build their online presence in a professional and attractive way, with a close, straightforward approach: you talk directly to me from start to finish.",
  "chip.video": "Video editing", "chip.diseno": "Graphic design",
  "why.eyebrow": "Why choose me", "why.title": "A website that works for your business",
  "why.f1t": "Tailor-made design", "why.f1d": "No generic templates: your site reflects your brand's identity.",
  "why.f2t": "Perfect on mobile", "why.f2d": "Most of your customers will see you on their phone. It looks great on any screen.",
  "why.f3t": "Fast and simple", "why.f3d": "Lightweight pages that load fast and lead customers straight to contacting you.",
  "why.f4t": "Direct contact", "why.f4d": "You talk to me at all times, on WhatsApp, no middlemen.",
  "serv.eyebrow": "Services", "serv.title": "What I can do for you",
  "advice.title": "Not sure which plan to choose? Don't worry.",
  "advice.text": "The plans are just a guide. Tell me your idea and I'll recommend the one that fits what you need, so you don't overpay or fall short.",
  "advice.cta": "Tell me your idea",
  "tab.web": "Websites", "tab.video": "Video Editing", "tab.flyer": "Flyers & Logos",
  "plan.cta": "Tell me your idea", "plan.popular": "Most popular",
  "plan.quote": "Price based on your project · free quote",
  "web.b.t": "Basic Plan", "web.b.d": "Ideal if you're just starting your online presence.",
  "web.b.1": "Presentation page with logo and description", "web.b.2": "WhatsApp contact section", "web.b.3": "Mobile-friendly design",
  "web.i.t": "Intermediate Plan", "web.i.d": "Take it one step further and make your brand stand out.",
  "web.i.0": "Everything in the Basic Plan", "web.i.1": "Product or service gallery", "web.i.2": "Social media links", "web.i.3": "More personalized design",
  "web.a.t": "Advanced Plan", "web.a.d": "For businesses that want a modern, fast and professional website.",
  "web.a.0": "Everything in the Intermediate Plan", "web.a.1": "Advanced form or bookings", "web.a.2": "Animations and visual effects", "web.a.3": "Speed optimization and 30-day support",
  "vid.b.t": "Reel Plan", "vid.b.d": "Perfect for TikToks, Reels or Shorts that grab attention.",
  "vid.b.1": "Editing of 1 short video (up to 1 min)", "vid.b.2": "Snappy cuts and transitions", "vid.b.3": "Copyright-free background music",
  "vid.i.t": "Content Plan", "vid.i.d": "Ideal for YouTube, tutorials or corporate content.",
  "vid.i.1": "Video editing up to 10 min", "vid.i.2": "Basic color correction", "vid.i.3": "Simple graphics and text",
  "vid.a.t": "Premium Plan", "vid.a.d": "The full package for music videos, ads and top-quality projects.",
  "vid.a.1": "Advanced editing (multi-camera)", "vid.a.2": "Visual effects and motion graphics", "vid.a.3": "Professional color grading",
  "fly.b.t": "Flyers Pack", "fly.b.d": "Ready-to-post pieces to promote your business on social media.",
  "fly.b.1": "3 flyers or social media posts", "fly.b.2": "Feed and story formats", "fly.b.3": "2 rounds of revisions",
  "fly.i.t": "Logo Pack", "fly.i.d": "Define your brand's identity.",
  "fly.i.1": "Logo design (3 proposals)", "fly.i.2": "Basic brand guide", "fly.i.3": "Formats for web and social media",
  "fly.a.t": "Full Brand Pack", "fly.a.d": "Logo, graphics and everything your brand needs to get started.",
  "fly.a.1": "Everything in the Logo Pack", "fly.a.2": "5 flyers or social media posts", "fly.a.3": "Social media covers and profile pictures",
  "serv.combo": "Need website + video + design? Let's put together a custom bundle with a discount.", "serv.combo.cta": "Ask me",
  "proc.eyebrow": "How I work", "proc.title": "From idea to live website in 4 steps",
  "proc.1t": "We talk", "proc.1d": "You tell me about your business, what you need and what you like.",
  "proc.2t": "I recommend a plan", "proc.2d": "Based on your idea I tell you which plan you need and send you a quote, no strings attached.",
  "proc.3t": "Development", "proc.3d": "I build your site and keep you updated along the way.",
  "proc.4t": "Launch!", "proc.4d": "We publish your website and I show you how to make the most of it.",
  "faq.eyebrow": "FAQ", "faq.title": "Got questions?",
  "faq.q1": "How long does it take to get my website ready?", "faq.a1": "It depends on the plan and how quickly we have the content (text, photos, logo). A Basic Plan is usually ready in a few days.",
  "faq.q2": "Do I need a logo, text and photos?", "faq.a2": "It helps a lot, but it's not required. If you don't have a logo I can design one (Logo Pack), and I'll help you write the text.",
  "faq.q3": "Can I ask for changes?", "faq.a3": "Yes! We adjust the design together during the process until you love it.",
  "faq.q4": "How do I pay?", "faq.a4": "We arrange it on WhatsApp. Usually part is paid upfront and the rest on delivery.",
  "faq.q5": "Are domain and hosting included?", "faq.a5": "I'll advise you on the best option for your business and help you set it up. We'll discuss it when putting together the quote.",
  "contact.eyebrow": "Contact", "contact.title": "Shall we start your project?",
  "contact.sub": "Tell me your idea and I'll reply on WhatsApp with the plan that best fits you and its quote. You don't need to know which plan to choose.",
  "form.name": "Your name", "form.name.ph": "e.g. John Smith",
  "form.biz": "Your business", "form.biz.ph": "e.g. Corner Bakery",
  "form.service": "What do you need?", "form.opt1": "Website", "form.opt2": "Video editing", "form.opt3": "Flyers & logos", "form.opt4": "A bundle / not sure yet",
  "form.ref": "You were looking at:",
  "form.msg": "Tell me your idea", "form.msg.ph": "What does your business do? What would you like the website to have? Is there a website you like as an example?",
  "form.send": "Send my idea via WhatsApp",
  "form.note": "I'll reply with the plan that best fits you. No strings attached.",
};

// Guardamos el español original del HTML
const es = {};
document.querySelectorAll("[data-i18n]").forEach((el) => { es[el.dataset.i18n] = el.innerHTML; });
document.querySelectorAll("[data-i18n-ph]").forEach((el) => { es[el.dataset.i18nPh] = el.placeholder; });

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem("lang", lang);
  const dict = lang === "en" ? en : es;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = dict[el.dataset.i18n];
    if (v !== undefined) el.innerHTML = v;
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    const v = dict[el.dataset.i18nPh];
    if (v !== undefined) el.placeholder = v;
  });
  document.querySelectorAll(".lang-toggle span").forEach((s) => s.classList.toggle("active", s.dataset.lang === lang));
  charIndex = 0; deleting = false;
  showPlanRef();
}

document.getElementById("lang-toggle").addEventListener("click", () => setLang(currentLang === "es" ? "en" : "es"));
if (currentLang !== "es") setLang(currentLang);

document.getElementById("year").textContent = new Date().getFullYear();
