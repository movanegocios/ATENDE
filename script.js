/* =========================================================
   MOVA — SCRIPT.JS COMPLETO CONSOLIDADO
   Menu, som, canvas, iPhone interativo, 12 cards rotativos,
   formulário com WhatsApp automático, App Script, n8n,
   Pixel, GTM, tracking e responsividade
========================================================= */

/* =========================================================
   1. CONFIGURAÇÃO GLOBAL
========================================================= */
const MOVA_DEFAULT_CONFIG = {
  whatsappNumber: "5511916072188",

  business: {
    name: "MOVA",
    brandName: "MOVA Atende",
    email: "contato@mova.com.br",
    instagram: "https://www.instagram.com/somossmova/"
  },

  appScript: {
    enabled: true,
    url: "https://script.google.com/macros/s/AKfycbzCrZsdObVRfqxZMixNMlpeoFySbLwkrPqO7jLow4TsICZpF0mjUmAmHBbvzL4Gh4yNug/exec",
    sendEvents: true,
    sendLeads: true,
    sendClicks: true,
    sendPageView: true
  },

  n8n: {
    enabled: true,
    webhookUrl: "https://projeto-automacoes-n8n.p5njm0.easypanel.host/webhook/mova",
    sendEvents: true,
    sendLeads: true,
    sendClicks: true,
    sendPageView: true
  },

  facebookPixel: {
    enabled: false,
    pixelId: "COLE_AQUI_O_PIXEL_ID",
    trackPageView: true,
    trackLead: true,
    trackClicks: true,
    trackCustomEvents: true
  },

  googleTagManager: {
    enabled: false,
    gtmId: "GTM-XXXXXXX",
    pushDataLayer: true,
    sendCustomEvents: true
  },

  tracking: {
    enabled: true,
    sendPageView: true,
    sendClicks: true,
    sendFormEvents: true,
    sendWhatsAppClicks: true,
    source: "site_mova",
    project: "MOVA"
  },

  behavior: {
    openWhatsAppAfterForm: true,
    resetFormAfterSubmit: true,
    enableButtonSound: true,
    enableHeroCanvas: true,
    enableChatLoop: true,
    enableCardRotation: true,
    enableTestimonialsSlider: true,
    smoothScroll: true
  },

  form: {
    diagnosticFormId: "movaLeadForm",
    formName: "diagnostico-mova",
    origem: "Site MOVA - Diagnóstico",
    loadingMessage: "Enviando informações...",
    openingWhatsAppMessage: "Abrindo WhatsApp...",
    successMessage: "Enviado com sucesso!"
  },

  debug: {
    enabled: false,
    logEvents: false,
    logFormData: false
  }
};

const MOVA_CONFIG = {
  ...MOVA_DEFAULT_CONFIG,
  ...(window.MOVA_CONFIG || {}),

  business: {
    ...MOVA_DEFAULT_CONFIG.business,
    ...((window.MOVA_CONFIG && window.MOVA_CONFIG.business) || {})
  },

  appScript: {
    ...MOVA_DEFAULT_CONFIG.appScript,
    ...((window.MOVA_CONFIG && window.MOVA_CONFIG.appScript) || {})
  },

  n8n: {
    ...MOVA_DEFAULT_CONFIG.n8n,
    ...((window.MOVA_CONFIG && window.MOVA_CONFIG.n8n) || {})
  },

  facebookPixel: {
    ...MOVA_DEFAULT_CONFIG.facebookPixel,
    ...((window.MOVA_CONFIG && window.MOVA_CONFIG.facebookPixel) || {})
  },

  googleTagManager: {
    ...MOVA_DEFAULT_CONFIG.googleTagManager,
    ...((window.MOVA_CONFIG && window.MOVA_CONFIG.googleTagManager) || {})
  },

  tracking: {
    ...MOVA_DEFAULT_CONFIG.tracking,
    ...((window.MOVA_CONFIG && window.MOVA_CONFIG.tracking) || {})
  },

  behavior: {
    ...MOVA_DEFAULT_CONFIG.behavior,
    ...((window.MOVA_CONFIG && window.MOVA_CONFIG.behavior) || {})
  },

  form: {
    ...MOVA_DEFAULT_CONFIG.form,
    ...((window.MOVA_CONFIG && window.MOVA_CONFIG.form) || {})
  },

  debug: {
    ...MOVA_DEFAULT_CONFIG.debug,
    ...((window.MOVA_CONFIG && window.MOVA_CONFIG.debug) || {})
  }
};

/* =========================================================
   2. UTILITÁRIOS
========================================================= */
function onlyNumbers(value) {
  return String(value || "").replace(/\D/g, "");
}

function safeText(value) {
  return String(value || "").trim();
}

function isPlaceholder(value) {
  if (!value || typeof value !== "string") return true;

  const text = value.trim().toUpperCase();

  return (
    text === "" ||
    text.includes("COLE_AQUI") ||
    text.includes("XXXX") ||
    text.includes("0000000000000")
  );
}

function createEventId(prefix = "mova") {
  return `${prefix}_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

function getDeviceInfo() {
  return {
    width: window.innerWidth,
    height: window.innerHeight,
    pixelRatio: window.devicePixelRatio || 1,
    userAgent: navigator.userAgent,
    language: navigator.language,
    platform: navigator.platform,
    touch: window.matchMedia("(hover: none)").matches,
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches
  };
}

function getCurrentPageData() {
  return {
    page_url: window.location.href,
    page_title: document.title,
    page_path: window.location.pathname,
    referrer: document.referrer || "",
    timestamp: new Date().toISOString()
  };
}

function debugLog(label, data) {
  if (!MOVA_CONFIG.debug || !MOVA_CONFIG.debug.enabled) return;
  console.log(`[MOVA] ${label}`, data);
}

const WHATSAPP_NUMBER = onlyNumbers(MOVA_CONFIG.whatsappNumber || "5500000000000");

const MOVA = {
  config: MOVA_CONFIG,

  isMobile() {
    return window.innerWidth <= 768 || window.matchMedia("(hover: none)").matches;
  },

  isReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  },

  isPlaceholder,

  onlyNumbers
};

/* =========================================================
   3. ENVIO SEGURO PARA ENDPOINTS
========================================================= */
async function sendToEndpoint(url, data, label = "endpoint") {
  if (!url || isPlaceholder(url)) return false;

  try {
    await fetch(url, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    debugLog(`${label} enviado`, data);
    return true;
  } catch (error) {
    console.warn(`[MOVA] Falha ao enviar para ${label}:`, error);
    return false;
  }
}

/* =========================================================
   4. EVENTOS — APP SCRIPT, N8N, PIXEL E DATALAYER
========================================================= */
async function sendMovaEvent(eventName, payload = {}) {
  if (!MOVA_CONFIG.tracking.enabled) return null;

  const eventData = {
    event: eventName,
    event_id: createEventId(eventName),
    project: MOVA_CONFIG.tracking.project || "MOVA",
    source: MOVA_CONFIG.tracking.source || "site_mova",
    ...getCurrentPageData(),
    device: getDeviceInfo(),
    ...payload
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(eventData);

  if (
    window.fbq &&
    typeof window.fbq === "function" &&
    MOVA_CONFIG.facebookPixel.trackCustomEvents
  ) {
    try {
      window.fbq("trackCustom", eventName, eventData);
    } catch (error) {
      console.warn("[MOVA] Pixel não recebeu evento:", error);
    }
  }

  const requests = [];

  const isClickEvent = eventName === "mova_click" || eventName.includes("click");
  const isPageViewEvent = eventName === "mova_page_loaded" || eventName.includes("page");
  const isLeadEvent = eventName.includes("lead") || eventName.includes("form");

  if (
    MOVA_CONFIG.appScript.enabled &&
    !isPlaceholder(MOVA_CONFIG.appScript.url)
  ) {
    const canSend =
      (isClickEvent && MOVA_CONFIG.appScript.sendClicks) ||
      (isPageViewEvent && MOVA_CONFIG.appScript.sendPageView) ||
      (isLeadEvent && MOVA_CONFIG.appScript.sendLeads) ||
      (!isClickEvent && !isPageViewEvent && !isLeadEvent && MOVA_CONFIG.appScript.sendEvents);

    if (canSend) {
      requests.push(
        sendToEndpoint(
          MOVA_CONFIG.appScript.url,
          {
            tipo: "evento_site_mova",
            destino: "app_script",
            ...eventData
          },
          "App Script Evento"
        )
      );
    }
  }

  if (
    MOVA_CONFIG.n8n.enabled &&
    !isPlaceholder(MOVA_CONFIG.n8n.webhookUrl)
  ) {
    const canSend =
      (isClickEvent && MOVA_CONFIG.n8n.sendClicks) ||
      (isPageViewEvent && MOVA_CONFIG.n8n.sendPageView) ||
      (isLeadEvent && MOVA_CONFIG.n8n.sendLeads) ||
      (!isClickEvent && !isPageViewEvent && !isLeadEvent && MOVA_CONFIG.n8n.sendEvents);

    if (canSend) {
      requests.push(
        sendToEndpoint(
          MOVA_CONFIG.n8n.webhookUrl,
          {
            tipo: "evento_site_mova",
            destino: "n8n",
            ...eventData
          },
          "n8n Evento"
        )
      );
    }
  }

  if (requests.length) {
    await Promise.allSettled(requests);
  }

  if (MOVA_CONFIG.debug.logEvents) {
    debugLog("Evento", eventData);
  }

  return eventData;
}

/* =========================================================
   5. GTM E FACEBOOK PIXEL
========================================================= */
(function initExternalTracking() {
  const gtm = MOVA_CONFIG.googleTagManager;

  if (gtm.enabled && !isPlaceholder(gtm.gtmId)) {
    window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({
      "gtm.start": new Date().getTime(),
      event: "gtm.js"
    });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtm.gtmId)}`;
    document.head.appendChild(script);
  }

  const pixel = MOVA_CONFIG.facebookPixel;

  if (pixel.enabled && !isPlaceholder(pixel.pixelId) && !window.fbq) {
    (function (f, b, e, v, n, t, s) {
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };

      if (!f._fbq) f._fbq = n;

      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];

      t = b.createElement(e);
      t.async = true;
      t.src = v;

      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

    window.fbq("init", pixel.pixelId);

    if (pixel.trackPageView) {
      window.fbq("track", "PageView");
    }
  }
})();

/* =========================================================
   6. SOM DOS BOTÕES
========================================================= */
let movaAudioCtx = null;

function playClick() {
  if (!MOVA_CONFIG.behavior.enableButtonSound) return;

  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!movaAudioCtx) {
      movaAudioCtx = new AudioCtx();
    }

    if (movaAudioCtx.state === "suspended") {
      movaAudioCtx.resume();
    }

    const osc = movaAudioCtx.createOscillator();
    const gain = movaAudioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(720, movaAudioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(430, movaAudioCtx.currentTime + 0.09);

    gain.gain.setValueAtTime(0.075, movaAudioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, movaAudioCtx.currentTime + 0.13);

    osc.connect(gain);
    gain.connect(movaAudioCtx.destination);

    osc.start(movaAudioCtx.currentTime);
    osc.stop(movaAudioCtx.currentTime + 0.13);
  } catch (error) {
    /* silencioso */
  }
}

document.addEventListener(
  "click",
  function (event) {
    if (
      event.target.closest(".btn-sound") ||
      event.target.closest("button") ||
      event.target.closest(".nav-links a") ||
      event.target.closest(".whatsapp-float")
    ) {
      playClick();
    }
  },
  true
);

/* =========================================================
   7. NAVBAR SCROLL
========================================================= */
(function initNavbarScroll() {
  const nav = document.getElementById("navbar");
  if (!nav) return;

  function updateNavbar() {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  }

  updateNavbar();
  window.addEventListener("scroll", updateNavbar, { passive: true });
})();

/* =========================================================
   8. MENU MOBILE
========================================================= */
(function initMobileMenu() {
  const nav = document.getElementById("navbar");
  const btn = document.getElementById("hamburger");
  const links = document.getElementById("navLinks");

  if (!nav || !btn || !links) return;

  let backdrop = document.getElementById("navBackdrop");

  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.className = "nav-backdrop";
    backdrop.id = "navBackdrop";
    backdrop.setAttribute("aria-hidden", "true");
    nav.appendChild(backdrop);
  }

  function openMenu() {
    links.classList.add("open");
    btn.classList.add("open");
    backdrop.classList.add("open");
    document.body.classList.add("menu-open");

    btn.setAttribute("aria-expanded", "true");
    btn.setAttribute("aria-label", "Fechar menu");

    sendMovaEvent("mova_menu_open", {
      source_element: "hamburger"
    });
  }

  function closeMenu() {
    links.classList.remove("open");
    btn.classList.remove("open");
    backdrop.classList.remove("open");
    document.body.classList.remove("menu-open");

    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Abrir menu");
  }

  function toggleMenu(event) {
    if (event) event.stopPropagation();

    if (links.classList.contains("open")) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  btn.addEventListener("click", toggleMenu);
  backdrop.addEventListener("click", closeMenu);

  links.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", function (event) {
    if (!links.classList.contains("open")) return;

    const clickedInsideMenu = links.contains(event.target);
    const clickedButton = btn.contains(event.target);

    if (!clickedInsideMenu && !clickedButton) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  window.addEventListener(
    "resize",
    function () {
      if (window.innerWidth > 900) {
        closeMenu();
      }
    },
    { passive: true }
  );
})();

/* =========================================================
   9. CANVAS HERO — POEIRA DIGITAL
========================================================= */
(function initHeroCanvas() {
  if (!MOVA_CONFIG.behavior.enableHeroCanvas) return;

  const canvas = document.getElementById("heroCanvas");
  const hero = document.getElementById("hero");

  if (!canvas || !hero) return;

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  let W = 0;
  let H = 0;
  let particles = [];
  let raf = null;
  let lastTime = 0;

  const DPR = Math.min(window.devicePixelRatio || 1, 2);

  const mouse = {
    x: -9999,
    y: -9999,
    active: false
  };

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function countParticles() {
    const area = W * H;

    if (window.innerWidth < 480) {
      return Math.min(95, Math.max(55, Math.floor(area / 12000)));
    }

    if (window.innerWidth < 900) {
      return Math.min(145, Math.max(85, Math.floor(area / 9500)));
    }

    return Math.min(280, Math.max(160, Math.floor(area / 6200)));
  }

  function createParticle(initial = false) {
    const depth = Math.random();
    const big = Math.random() > 0.84;
    const square = Math.random() > 0.78;

    return {
      x: Math.random() * W,
      y: initial ? Math.random() * H : H + rand(20, 100),
      vx: rand(-0.32, 0.32) * (0.7 + depth),
      vy: rand(-0.62, -0.18) * (0.75 + depth),
      size: big ? rand(2.0, 4.5) * (0.8 + depth) : rand(0.6, 1.8) * (0.75 + depth),
      alpha: rand(0.18, 0.62) * (0.72 + depth),
      depth,
      pulse: rand(0, Math.PI * 2),
      rotate: rand(0, Math.PI * 2),
      rotateSpeed: rand(-0.018, 0.018),
      square
    };
  }

  function resize() {
    const rect = hero.getBoundingClientRect();

    W = Math.max(window.innerWidth, Math.floor(rect.width));
    H = Math.max(560, Math.floor(rect.height));

    canvas.width = Math.floor(W * DPR);
    canvas.height = Math.floor(H * DPR);

    canvas.style.width = W + "px";
    canvas.style.height = H + "px";

    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

    particles = Array.from({ length: countParticles() }, () => createParticle(true));
  }

  function drawBackground(time) {
    const move = Math.sin(time * 0.00028) * 28;

    const g1 = ctx.createRadialGradient(
      W * 0.22 + move,
      H * 0.20,
      0,
      W * 0.22 + move,
      H * 0.20,
      W * 0.68
    );

    g1.addColorStop(0, "rgba(124,58,237,0.30)");
    g1.addColorStop(0.38, "rgba(168,85,247,0.14)");
    g1.addColorStop(1, "rgba(255,255,255,0)");

    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    const g2 = ctx.createRadialGradient(
      W * 0.82 - move,
      H * 0.32,
      0,
      W * 0.82 - move,
      H * 0.32,
      W * 0.56
    );

    g2.addColorStop(0, "rgba(109,40,217,0.24)");
    g2.addColorStop(0.46, "rgba(124,58,237,0.09)");
    g2.addColorStop(1, "rgba(255,255,255,0)");

    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);
  }

  function drawConnections() {
    const maxDist = window.innerWidth < 700 ? 100 : 150;
    const maxLines = window.innerWidth < 700 ? 3 : 5;

    for (let i = 0; i < particles.length; i++) {
      let lines = 0;

      for (let j = i + 1; j < particles.length; j++) {
        if (lines >= maxLines) break;

        const a = particles[i];
        const b = particles[j];

        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);

        if (dist < maxDist) {
          const depth = (a.depth + b.depth) / 2;
          const opacity = (1 - dist / maxDist) * (0.18 + depth * 0.14);

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(109,40,217,${opacity})`;
          ctx.lineWidth = 0.6 + depth * 0.75;
          ctx.stroke();

          lines++;
        }
      }
    }
  }

  function updateParticle(p, delta) {
    const speed = Math.min(delta / 16.67, 2);

    if (mouse.active) {
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const d = Math.hypot(dx, dy);
      const radius = 150 + p.depth * 80;

      if (d < radius) {
        const force = (radius - d) / radius;
        p.x += (dx / (d || 1)) * force * (1.7 + p.depth * 2.4);
        p.y += (dy / (d || 1)) * force * (1.7 + p.depth * 2.4);
      }
    }

    p.x += (p.vx + Math.sin(p.pulse) * 0.16) * speed;
    p.y += (p.vy + Math.cos(p.pulse * 0.7) * 0.1) * speed;

    p.pulse += (0.018 + p.depth * 0.018) * speed;
    p.rotate += p.rotateSpeed * speed;

    if (p.y < -60 || p.x < -90 || p.x > W + 90) {
      Object.assign(p, createParticle(false));
      p.y = H + rand(30, 110);
    }
  }

  function drawParticle(p) {
    const flicker = 0.74 + Math.sin(p.pulse) * 0.26;
    const alpha = Math.min(0.78, p.alpha * flicker);

    ctx.save();

    ctx.globalAlpha = alpha;
    ctx.shadowBlur = 9 + p.depth * 18;
    ctx.shadowColor = "rgba(109,40,217,0.56)";
    ctx.fillStyle = p.depth > 0.72 ? "rgba(76,29,149,1)" : "rgba(124,58,237,1)";

    if (p.square) {
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotate);
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
    } else {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();

    if (p.depth > 0.82 && window.innerWidth > 700) {
      ctx.save();
      ctx.globalAlpha = alpha * 0.2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 4.6, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(109,40,217,0.30)";
      ctx.fill();
      ctx.restore();
    }
  }

  function loop(time = 0) {
    const delta = lastTime ? time - lastTime : 16.67;
    lastTime = time;

    ctx.clearRect(0, 0, W, H);

    drawBackground(time);
    drawConnections();

    particles.forEach((particle) => {
      updateParticle(particle, delta);
      drawParticle(particle);
    });

    raf = requestAnimationFrame(loop);
  }

  window.addEventListener(
    "mousemove",
    function (event) {
      const rect = hero.getBoundingClientRect();

      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
      mouse.active = true;
    },
    { passive: true }
  );

  window.addEventListener(
    "mouseleave",
    function () {
      mouse.x = -9999;
      mouse.y = -9999;
      mouse.active = false;
    },
    { passive: true }
  );

  window.addEventListener("resize", resize, { passive: true });

  resize();

  if (!MOVA.isReducedMotion()) {
    loop();
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      if (raf) cancelAnimationFrame(raf);
      raf = null;
    } else if (!raf && !MOVA.isReducedMotion()) {
      lastTime = 0;
      loop();
    }
  });
})();

/* =========================================================
   10. MOVIMENTO 3D DO IPHONE E CARDS
========================================================= */
(function initHero3DMotion() {
  const phone = document.getElementById("iphone17Pro");
  const cardsLayer = document.getElementById("heroEventsLayer");

  if ((!phone && !cardsLayer) || MOVA.isReducedMotion()) return;

  let mouseX = 0;
  let mouseY = 0;
  let currentX = 0;
  let currentY = 0;
  let raf = null;

  function updateFromPointer(clientX, clientY) {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;

    mouseX = (clientX - cx) / cx;
    mouseY = (clientY - cy) / cy;
  }

  window.addEventListener(
    "mousemove",
    function (event) {
      if (window.innerWidth <= 768) return;
      updateFromPointer(event.clientX, event.clientY);
    },
    { passive: true }
  );

  function animate() {
    currentX += (mouseX - currentX) * 0.05;
    currentY += (mouseY - currentY) * 0.05;

    const floatY = Math.sin(Date.now() * 0.001) * -3;

    if (phone && window.innerWidth > 768) {
      phone.style.transform = `
        rotateY(${currentX * 5}deg)
        rotateX(${-currentY * 4}deg)
        translateY(${floatY}px)
      `;
    }

    if (cardsLayer && window.innerWidth > 768) {
      cardsLayer.style.transform = `translate3d(${currentX * 10}px, ${currentY * 8}px, 0)`;
    }

    raf = requestAnimationFrame(animate);
  }

  animate();

  document.addEventListener("visibilitychange", function () {
    if (document.hidden && raf) {
      cancelAnimationFrame(raf);
      raf = null;
    } else if (!document.hidden && !raf) {
      animate();
    }
  });
})();

/* =========================================================
   11. REVEAL ON SCROLL
========================================================= */
(function initReveal() {
  const elements = document.querySelectorAll(".reveal");

  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  elements.forEach((el) => observer.observe(el));
})();

/* =========================================================
   12. IPHONE — MENSAGENS + 12 CARDS / 4 VISÍVEIS
========================================================= */
(function initAutomaticChatAndCards() {
  if (!MOVA_CONFIG.behavior.enableChatLoop) return;

  const phoneMsgs = document.getElementById("phoneMsgs");
  const heroEventsLayer = document.getElementById("heroEventsLayer");

  if (!phoneMsgs || !heroEventsLayer) return;

  const visiblePositions = ["pos-a", "pos-b", "pos-c", "pos-d"];

  const benefitCards = [
    { icon: "⚡", title: "Resposta imediata", desc: "O cliente recebe retorno em segundos." },
    { icon: "📋", title: "Lead organizado", desc: "Nome, contato e interesse vão para sua base." },
    { icon: "🕒", title: "Atendimento 24h", desc: "Sua empresa responde mesmo fora do horário." },
    { icon: "🔁", title: "Follow-up automático", desc: "O sistema acompanha quem ainda não comprou." },
    { icon: "📊", title: "Dados na planilha", desc: "Tudo pode ser salvo no Google Sheets." },
    { icon: "🔗", title: "Fluxos no n8n", desc: "Automações conectadas com seu processo." },
    { icon: "🎯", title: "Pixel integrado", desc: "Eventos para campanhas e remarketing." },
    { icon: "📡", title: "GTM preparado", desc: "Tags e eventos centralizados com segurança." },
    { icon: "💬", title: "WhatsApp inteligente", desc: "Conversas mais rápidas e profissionais." },
    { icon: "✅", title: "Menos perda", desc: "Reduz clientes esquecidos no atendimento." },
    { icon: "🏆", title: "Mais conversão", desc: "Atendimento rápido aumenta a chance de venda." },
    { icon: "🧠", title: "IA treinada", desc: "Respostas alinhadas com sua empresa." }
  ];

  const sequence = [
    { type: "in", text: "Oi! vocês automatizam meu atendimento?" },
    { type: "out", text: "Sim 😊 A MOVA automatiza seu atendimento e responde seus clientes em segundos." },
    { type: "in", text: "E vocês conseguem salvar meus leads?" },
    { type: "out", text: "Sim. Nome, WhatsApp e interesse podem ir direto para App Script, planilha, n8n ou CRM. ✅" },
    { type: "in", text: "Funciona fora do horário comercial?" },
    { type: "out", text: "Funciona 24h por dia, inclusive à noite, finais de semana e feriados. ⚡" },
    { type: "in", text: "E dá para fazer follow-up também?" },
    { type: "out", text: "Dá sim. Podemos criar fluxos, lembretes e follow-up automático pelo n8n. 🚀" },
    { type: "in", text: "E dá para rastrear conversão também?" },
    { type: "out", text: "Dá sim. Podemos integrar Pixel, GTM e eventos para medir seus resultados. 🎯" },
    { type: "in", text: "Perfeito. Quero começar." },
    { type: "out", text: "Ótimo! Vou organizar tudo para o seu negócio e iniciar seu diagnóstico agora. 🚀" }
  ];

  let loopTimer = null;
  let cardTimer = null;
  let currentCardStart = 0;

  function scrollToBottom() {
    phoneMsgs.scrollTop = phoneMsgs.scrollHeight;
  }

  function createMessage(item) {
    const div = document.createElement("div");
    div.className = `msg msg-${item.type} anim-msg`;
    div.textContent = item.text;
    return div;
  }

  function createTyping() {
    const typing = document.createElement("div");
    typing.className = "msg-typing anim-msg";
    typing.setAttribute("aria-label", "Digitando");
    typing.innerHTML = "<span></span><span></span><span></span>";
    return typing;
  }

  function createBenefitCard(cardData, positionClass) {
    const card = document.createElement("div");

    card.className = `hero-event-card ${positionClass}`;
    card.innerHTML = `
      <span class="event-icon">${cardData.icon}</span>
      <div class="event-text">
        <strong>${cardData.title}</strong>
        <small>${cardData.desc}</small>
      </div>
    `;

    return card;
  }

  function getNextFourCards() {
    const selected = [];

    for (let i = 0; i < 4; i++) {
      const index = (currentCardStart + i) % benefitCards.length;
      selected.push(benefitCards[index]);
    }

    currentCardStart = (currentCardStart + 4) % benefitCards.length;

    return selected;
  }

  function renderBenefitCards() {
    const oldCards = Array.from(heroEventsLayer.querySelectorAll(".hero-event-card"));

    oldCards.forEach((card) => {
      card.classList.add("is-leaving");
    });

    setTimeout(
      () => {
        heroEventsLayer.innerHTML = "";

        const nextCards = getNextFourCards();

        nextCards.forEach((cardData, index) => {
          const card = createBenefitCard(cardData, visiblePositions[index]);
          card.style.animationDelay = `${index * 0.12}s, ${0.58 + index * 0.12}s`;
          heroEventsLayer.appendChild(card);
        });
      },
      oldCards.length ? 380 : 0
    );
  }

  function startCardRotation() {
    if (!MOVA_CONFIG.behavior.enableCardRotation) return;

    renderBenefitCards();

    if (cardTimer) {
      clearInterval(cardTimer);
    }

    cardTimer = setInterval(() => {
      renderBenefitCards();
    }, 4300);
  }

  function appendMessage(item) {
    const msg = createMessage(item);
    phoneMsgs.appendChild(msg);

    requestAnimationFrame(() => {
      msg.classList.add("visible");
      scrollToBottom();
    });

    const visibleMessages = phoneMsgs.querySelectorAll(".msg");

    if (visibleMessages.length > 6) {
      visibleMessages[0].remove();
    }
  }

  function clearMessagesOnly() {
    phoneMsgs.innerHTML = "";
  }

  function runSequence() {
    clearMessagesOnly();

    let delay = 300;

    sequence.forEach((item) => {
      if (item.type === "in") {
        setTimeout(() => {
          appendMessage(item);
        }, delay);

        delay += 1300;
      } else {
        setTimeout(() => {
          const typing = createTyping();
          phoneMsgs.appendChild(typing);

          requestAnimationFrame(() => {
            typing.classList.add("visible");
            scrollToBottom();
          });

          setTimeout(() => {
            typing.remove();
            appendMessage(item);
          }, 820);
        }, delay);

        delay += 1850;
      }
    });

    loopTimer = setTimeout(runSequence, delay + 2200);
  }

  startCardRotation();
  runSequence();

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      if (loopTimer) {
        clearTimeout(loopTimer);
        loopTimer = null;
      }

      if (cardTimer) {
        clearInterval(cardTimer);
        cardTimer = null;
      }
    } else {
      if (!loopTimer) {
        runSequence();
      }

      if (!cardTimer) {
        startCardRotation();
      }
    }
  });
})();

/* =========================================================
   13. SLIDER DE DEPOIMENTOS
========================================================= */
(function initTestimonialsSlider() {
  if (!MOVA_CONFIG.behavior.enableTestimonialsSlider) return;

  const track = document.getElementById("testimonialsTrack");
  const dotsWrap = document.getElementById("tnavDots");
  const prevBtn = document.getElementById("tnavPrev");
  const nextBtn = document.getElementById("tnavNext");

  if (!track || !dotsWrap) return;

  const cards = Array.from(track.querySelectorAll(".tcard"));
  if (!cards.length) return;

  let current = 0;
  let timer = null;

  function getVisible() {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 960) return 2;
    return 3;
  }

  function totalSlides() {
    return Math.max(1, Math.ceil(cards.length / getVisible()));
  }

  function getGap() {
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.gap || style.columnGap || "24");
    return Number.isFinite(gap) ? gap : 24;
  }

  function buildDots() {
    dotsWrap.innerHTML = "";

    for (let i = 0; i < totalSlides(); i++) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "tnav-dot" + (i === current ? " active" : "");
      dot.setAttribute("aria-label", `Slide ${i + 1}`);

      dot.addEventListener("click", function () {
        current = i;
        update();
        restart();

        sendMovaEvent("mova_testimonial_dot", {
          current_slide: current
        });
      });

      dotsWrap.appendChild(dot);
    }
  }

  function update() {
    const visible = getVisible();
    const total = totalSlides();

    current = Math.max(0, Math.min(current, total - 1));

    const cardWidth = cards[0].offsetWidth || 300;
    const gap = getGap();
    const offset = current * visible * (cardWidth + gap);

    track.style.transform = `translateX(-${offset}px)`;

    dotsWrap.querySelectorAll(".tnav-dot").forEach(function (dot, index) {
      dot.classList.toggle("active", index === current);
    });
  }

  function next() {
    current = (current + 1) % totalSlides();
    update();
  }

  function prev() {
    current = current === 0 ? totalSlides() - 1 : current - 1;
    update();
  }

  function start() {
    if (timer || MOVA.isReducedMotion()) return;
    timer = setInterval(next, 5000);
  }

  function stop() {
    clearInterval(timer);
    timer = null;
  }

  function restart() {
    stop();
    start();
  }

  prevBtn?.addEventListener("click", function () {
    prev();
    restart();

    sendMovaEvent("mova_testimonial_prev", {
      current_slide: current
    });
  });

  nextBtn?.addEventListener("click", function () {
    next();
    restart();

    sendMovaEvent("mova_testimonial_next", {
      current_slide: current
    });
  });

  track.addEventListener("mouseenter", stop);
  track.addEventListener("mouseleave", start);

  let startX = 0;
  let startY = 0;

  track.addEventListener(
    "touchstart",
    function (event) {
      if (!event.touches.length) return;

      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
      stop();
    },
    { passive: true }
  );

  track.addEventListener(
    "touchend",
    function (event) {
      if (!event.changedTouches.length) return;

      const diffX = startX - event.changedTouches[0].clientX;
      const diffY = startY - event.changedTouches[0].clientY;

      if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY)) {
        diffX > 0 ? next() : prev();

        sendMovaEvent("mova_testimonial_swipe", {
          direction: diffX > 0 ? "next" : "prev",
          current_slide: current
        });
      }

      start();
    },
    { passive: true }
  );

  window.addEventListener(
    "resize",
    function () {
      current = 0;
      buildDots();
      update();
    },
    { passive: true }
  );

  buildDots();
  update();
  start();
})();

/* =========================================================
   14. SMOOTH SCROLL
========================================================= */
(function initSmoothScroll() {
  if (!MOVA_CONFIG.behavior.smoothScroll) return;

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (event) {
      const id = anchor.getAttribute("href");

      if (!id || id === "#") return;

      const target = document.querySelector(id);
      if (!target) return;

      event.preventDefault();

      const top = target.getBoundingClientRect().top + window.pageYOffset - 86;

      window.scrollTo({
        top,
        behavior: MOVA.isReducedMotion() ? "auto" : "smooth"
      });
    });
  });
})();

/* =========================================================
   15. WHATSAPP DINÂMICO
========================================================= */
(function updateWhatsAppLinks() {
  if (!WHATSAPP_NUMBER || isPlaceholder(WHATSAPP_NUMBER)) return;

  document.querySelectorAll('a[href*="wa.me"]').forEach(function (anchor) {
    try {
      const url = new URL(anchor.href);
      const parts = url.pathname.split("/").filter(Boolean);

      if (parts.length) {
        parts[0] = WHATSAPP_NUMBER;
        url.pathname = "/" + parts.join("/");
        anchor.href = url.toString();
      }
    } catch (error) {
      const href = anchor.getAttribute("href") || "";
      anchor.setAttribute("href", href.replace(/wa\.me\/[0-9]+/, `wa.me/${WHATSAPP_NUMBER}`));
    }
  });
})();

/* =========================================================
   16. TRACKING DOS CLIQUES
========================================================= */
(function initTrackingClicks() {
  if (!MOVA_CONFIG.tracking.enabled || !MOVA_CONFIG.tracking.sendClicks) return;

  document.addEventListener(
    "click",
    function (event) {
      const item = event.target.closest("[data-track]");
      if (!item) return;

      const href = item.getAttribute("href") || "";
      const trackName = item.getAttribute("data-track") || "";

      sendMovaEvent("mova_click", {
        track: trackName,
        text: safeText(item.innerText || item.getAttribute("aria-label") || ""),
        href,
        tag: item.tagName ? item.tagName.toLowerCase() : ""
      });

      if (href.includes("wa.me") && MOVA_CONFIG.tracking.sendWhatsAppClicks) {
        sendMovaEvent("mova_whatsapp_click", {
          track: trackName,
          href
        });
      }
    },
    true
  );
})();

/* =========================================================
   17. FORMULÁRIO DIAGNÓSTICO MOVA
   WhatsApp abre automaticamente com os dados preenchidos
========================================================= */
/* =========================================================
   17. FORMULÁRIO DIAGNÓSTICO MOVA
   WhatsApp rápido, direto e sem página branca
========================================================= */
(function initMovaLeadForm() {
  const form = document.getElementById(MOVA_CONFIG.form.diagnosticFormId || "movaLeadForm");

  if (!form) return;

  function formatLeadData(formData) {
    return {
      nome: safeText(formData.get("nome")),
      telefone: safeText(formData.get("telefone")),
      telefone_numeros: onlyNumbers(formData.get("telefone")),
      empresa: safeText(formData.get("empresa")),
      segmento: safeText(formData.get("segmento")),
      problema: safeText(formData.get("problema")),
      servico: safeText(formData.get("servico")),
      mensagem: safeText(formData.get("mensagem")),
      origem: safeText(formData.get("origem") || MOVA_CONFIG.form.origem || "Site MOVA - Diagnóstico"),
      formulario: form.getAttribute("data-mova-form") || MOVA_CONFIG.form.formName || "diagnostico-mova",
      ...getCurrentPageData()
    };
  }

  function validateLead(data) {
    if (!data.nome) return "Digite seu nome.";
    if (!data.telefone_numeros || data.telefone_numeros.length < 10) return "Digite um WhatsApp válido.";
    if (!data.empresa) return "Digite o nome da empresa.";
    if (!data.segmento) return "Selecione o segmento.";
    if (!data.problema) return "Selecione o maior problema.";
    if (!data.servico) return "Selecione o interesse principal.";

    return null;
  }

  function buildWhatsAppMessage(data) {
    return [
      "Olá, MOVA! Quero solicitar um diagnóstico para meu negócio.",
      "",
      `*Nome:* ${data.nome}`,
      `*Telefone:* ${data.telefone}`,
      `*Empresa:* ${data.empresa}`,
      `*Segmento:* ${data.segmento}`,
      `*Maior problema hoje:* ${data.problema}`,
      `*Interesse principal:* ${data.servico}`,
      "",
      `*Mensagem:* ${data.mensagem || "Não informado"}`,
      "",
      "Gostaria de entender como a MOVA pode automatizar meu atendimento e melhorar minhas vendas."
    ].join("\n");
  }

  function buildWhatsAppUrl(data) {
    const whatsappNumber = onlyNumbers(
      MOVA_CONFIG.whatsappNumber ||
      WHATSAPP_NUMBER ||
      "5500000000000"
    );

    const message = buildWhatsAppMessage(data);

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  function buildLeadPayload(data) {
    return {
      tipo: "lead_diagnostico_mova",
      event: "lead_diagnostico_mova",
      event_id: createEventId("lead_diagnostico_mova"),
      project: MOVA_CONFIG.tracking.project || "MOVA",
      source: MOVA_CONFIG.tracking.source || "site_mova",
      device: getDeviceInfo(),
      ...data
    };
  }

  function sendPayloadFast(url, payload, label) {
    if (!url || isPlaceholder(url)) return;

    try {
      const body = JSON.stringify(payload);

      /*
        sendBeacon é mais rápido para envio em segundo plano.
        Ele não trava a abertura do WhatsApp.
      */
      if (navigator.sendBeacon) {
        const blob = new Blob([body], { type: "text/plain;charset=UTF-8" });
        navigator.sendBeacon(url, blob);
        return;
      }

      /*
        Fallback caso o navegador não suporte sendBeacon.
      */
      fetch(url, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        headers: {
          "Content-Type": "text/plain;charset=UTF-8"
        },
        body
      }).catch(function (error) {
        console.warn(`[MOVA] Falha ao enviar ${label}:`, error);
      });

    } catch (error) {
      console.warn(`[MOVA] Erro no envio rápido ${label}:`, error);
    }
  }

  function sendLeadInBackground(data) {
    const leadPayload = buildLeadPayload(data);

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(leadPayload);

    if (window.fbq && typeof window.fbq === "function" && MOVA_CONFIG.facebookPixel.trackLead) {
      try {
        window.fbq("track", "Lead", {
          content_name: "Diagnóstico MOVA",
          content_category: data.servico,
          status: "submitted"
        });

        window.fbq("trackCustom", "LeadDiagnosticoMova", leadPayload);
      } catch (error) {
        console.warn("[MOVA] Pixel não recebeu lead:", error);
      }
    }

    if (
      MOVA_CONFIG.appScript.enabled &&
      MOVA_CONFIG.appScript.sendLeads &&
      !isPlaceholder(MOVA_CONFIG.appScript.url)
    ) {
      sendPayloadFast(
        MOVA_CONFIG.appScript.url,
        {
          destino: "app_script",
          ...leadPayload
        },
        "App Script Lead"
      );
    }

    if (
      MOVA_CONFIG.n8n.enabled &&
      MOVA_CONFIG.n8n.sendLeads &&
      !isPlaceholder(MOVA_CONFIG.n8n.webhookUrl)
    ) {
      sendPayloadFast(
        MOVA_CONFIG.n8n.webhookUrl,
        {
          destino: "n8n",
          ...leadPayload
        },
        "n8n Lead"
      );
    }

    sendMovaEvent("mova_form_submit_success", {
      form: data.formulario,
      nome: data.nome,
      empresa: data.empresa,
      segmento: data.segmento,
      servico: data.servico
    });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const submitButton = form.querySelector(".mova-submit");
    const originalText = submitButton ? submitButton.innerHTML : "";

    const formData = new FormData(form);
    const leadData = formatLeadData(formData);
    const validationError = validateLead(leadData);

    if (validationError) {
      alert(validationError);

      sendMovaEvent("mova_form_validation_error", {
        form: leadData.formulario,
        error: validationError
      });

      return;
    }

    const whatsappUrl = buildWhatsAppUrl(leadData);

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.classList.add("is-success");
      submitButton.innerHTML = "Abrindo WhatsApp...";
    }

    /*
      Envia os dados em segundo plano.
      Não esperamos terminar para abrir o WhatsApp.
    */
    sendLeadInBackground(leadData);

    /*
      Abre direto o WhatsApp com os dados preenchidos.
      Sem página branca.
      Sem esperar App Script/n8n.
    */
    if (MOVA_CONFIG.behavior.openWhatsAppAfterForm) {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }

    setTimeout(function () {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.classList.remove("is-success");
        submitButton.innerHTML = originalText;
      }

      if (MOVA_CONFIG.behavior.resetFormAfterSubmit) {
        form.reset();
      }
    }, 700);
  });
})();

/* =========================================================
   18. MÁSCARA DE TELEFONE
========================================================= */
(function initPhoneMask() {
  const phoneInput = document.getElementById("leadTelefone");

  if (!phoneInput) return;

  phoneInput.addEventListener("input", function () {
    let value = onlyNumbers(phoneInput.value);

    if (value.length > 11) {
      value = value.slice(0, 11);
    }

    if (value.length <= 10) {
      phoneInput.value = value.replace(/^(\d{0,2})(\d{0,4})(\d{0,4}).*/, function (_, ddd, part1, part2) {
        let output = "";

        if (ddd) output += `(${ddd}`;
        if (ddd.length === 2) output += ") ";
        if (part1) output += part1;
        if (part2) output += `-${part2}`;

        return output;
      });
    } else {
      phoneInput.value = value.replace(/^(\d{0,2})(\d{0,5})(\d{0,4}).*/, function (_, ddd, part1, part2) {
        let output = "";

        if (ddd) output += `(${ddd}`;
        if (ddd.length === 2) output += ") ";
        if (part1) output += part1;
        if (part2) output += `-${part2}`;

        return output;
      });
    }
  });
})();

/* =========================================================
   19. PAGE LOADED
========================================================= */
window.addEventListener("load", function () {
  if (!MOVA_CONFIG.tracking.enabled || !MOVA_CONFIG.tracking.sendPageView) return;

  sendMovaEvent("mova_page_loaded", {
    viewport: {
      width: window.innerWidth,
      height: window.innerHeight
    }
  });
});

/* =========================================================
   20. DEBUG GLOBAL
========================================================= */
window.MOVA_SITE = {
  config: MOVA_CONFIG,
  sendEvent: sendMovaEvent,
  onlyNumbers,
  isPlaceholder,
  getDeviceInfo
};