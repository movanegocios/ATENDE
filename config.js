/* =========================================================
   MOVA — CONFIG.JS COMPLETO ATUALIZADO
   Configuração central do site
   IMPORTANTE: carregar antes do script.js
========================================================= */

window.MOVA_CONFIG = {
  /* =========================================================
     1. DADOS PRINCIPAIS DA MARCA
  ========================================================= */
  business: {
    name: "MOVA",
    brandName: "MOVA Atende",
    slogan: "Automação, IA e Estratégia Digital",

    email: "contato@mova.com.br",
    instagram: "https://www.instagram.com/somossmova/",
    siteUrl: "",

    cidade: "São Paulo",
    estado: "SP",
    pais: "Brasil"
  },

  /* =========================================================
     2. WHATSAPP PRINCIPAL

     Use somente números.
     Formato correto:
     55 + DDD + número

     Exemplo:
     5511916072188
  ========================================================= */
  whatsappNumber: "5511916072188",

  whatsappMessages: {
    default: "Olá, quero saber mais sobre a MOVA.",
    hero: "Olá, quero automatizar meu atendimento com a MOVA.",
    diagnostic: "Olá, quero solicitar um diagnóstico para meu negócio.",
    finalCta: "Olá, quero transformar meu WhatsApp em uma máquina de vendas.",
    footer: "Olá, quero falar com a MOVA."
  },

  /* =========================================================
     3. GOOGLE APP SCRIPT

     Usado para salvar:
     - leads;
     - eventos;
     - cliques;
     - page views;
     - dados do dispositivo;
     - origem do formulário.

     Para ativar:
     enabled: true

     Para desativar:
     enabled: false
  ========================================================= */
  appScript: {
    enabled: true,

    url: "https://script.google.com/macros/s/AKfycbzCrZsdObVRfqxZMixNMlpeoFySbLwkrPqO7jLow4TsICZpF0mjUmAmHBbvzL4Gh4yNug/exec",

    sendEvents: true,
    sendLeads: true,
    sendClicks: true,
    sendPageView: true
  },

  /* =========================================================
     4. N8N

     Usado para automações:
     - criar lead;
     - enviar alerta;
     - acionar follow-up;
     - integrar CRM;
     - mandar dados para outros sistemas.

     Quando tiver o webhook real:
     enabled: true
     webhookUrl: "SUA_URL_DO_WEBHOOK_N8N"
  ========================================================= */
  n8n: {
    enabled: true,

    webhookUrl: "https://projeto-automacoes-n8n.p5njm0.easypanel.host/webhook/mova",

    sendEvents: true,
    sendLeads: true,
    sendClicks: true,
    sendPageView: true
  },

  /* =========================================================
     5. FACEBOOK PIXEL / META PIXEL

     Usado para rastrear:
     - PageView;
     - Lead;
     - cliques;
     - eventos personalizados.

     Quando tiver o ID real:
     enabled: true
     pixelId: "SEU_PIXEL_ID"
  ========================================================= */
  facebookPixel: {
    enabled: false,

    pixelId: "COLE_AQUI_O_PIXEL_ID",

    trackPageView: true,
    trackLead: true,
    trackClicks: true,
    trackCustomEvents: true
  },

  /* =========================================================
     6. GOOGLE TAG MANAGER

     Usado para centralizar:
     - tags;
     - pixel;
     - analytics;
     - eventos;
     - conversões.

     Quando tiver o ID real:
     enabled: true
     gtmId: "GTM-XXXXXXX"
  ========================================================= */
  googleTagManager: {
    enabled: false,

    gtmId: "GTM-XXXXXXX",

    pushDataLayer: true,
    sendCustomEvents: true
  },

  /* =========================================================
     7. TRACKING GERAL

     Controla o que o script.js envia como evento.
  ========================================================= */
  tracking: {
    enabled: true,

    source: "site_mova",
    project: "MOVA",

    sendPageView: true,
    sendClicks: true,
    sendFormEvents: true,
    sendWhatsAppClicks: true
  },

  /* =========================================================
     8. FORMULÁRIO DE DIAGNÓSTICO

     Compatível com o novo script.js.

     O campo openingWhatsAppMessage aparece no botão depois que
     o formulário é enviado e o WhatsApp está sendo aberto.
  ========================================================= */
  form: {
    diagnosticFormId: "movaLeadForm",
    formName: "diagnostico-mova",
    origem: "Site MOVA - Diagnóstico",

    loadingMessage: "Enviando informações...",
    openingWhatsAppMessage: "Abrindo WhatsApp...",
    successMessage: "Enviado com sucesso!",

    requiredFields: [
      "nome",
      "telefone",
      "empresa",
      "segmento",
      "problema",
      "servico"
    ]
  },

  /* =========================================================
     9. COMPORTAMENTO DO SITE

     IMPORTANTE:
     openWhatsAppAfterForm precisa estar true para abrir o
     WhatsApp automaticamente com os dados preenchidos.
  ========================================================= */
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

  /* =========================================================
     10. TEXTOS DO WHATSAPP DO FORMULÁRIO

     O script.js já monta a mensagem automaticamente com:
     - nome;
     - telefone;
     - empresa;
     - segmento;
     - problema;
     - serviço;
     - mensagem.

     Esses textos ficam preparados para futuras personalizações.
  ========================================================= */
  formWhatsAppTemplate: {
    title: "Olá, MOVA! Quero solicitar um diagnóstico para meu negócio.",
    closing: "Gostaria de entender como a MOVA pode automatizar meu atendimento e melhorar minhas vendas."
  },

  /* =========================================================
     11. COLUNAS RECOMENDADAS PARA A PLANILHA

     Esses nomes combinam com o App Script que te entreguei.
  ========================================================= */
  leadFields: [
    "timestamp",
    "tipo",
    "event",
    "event_id",
    "project",
    "source",
    "destino",

    "nome",
    "telefone",
    "telefone_numeros",
    "empresa",
    "segmento",
    "problema",
    "servico",
    "mensagem",
    "origem",
    "formulario",

    "page_url",
    "page_title",
    "page_path",
    "referrer",

    "device_width",
    "device_height",
    "device_pixelRatio",
    "device_userAgent",
    "device_language",
    "device_platform",
    "device_touch",
    "device_reducedMotion"
  ],

  eventFields: [
    "timestamp",
    "tipo",
    "event",
    "event_id",
    "project",
    "source",
    "destino",

    "track",
    "text",
    "href",
    "tag",

    "page_url",
    "page_title",
    "page_path",
    "referrer",

    "device_width",
    "device_height",
    "device_pixelRatio",
    "device_userAgent",
    "device_language",
    "device_platform",
    "device_touch",
    "device_reducedMotion"
  ],

  /* =========================================================
     12. CONFIGURAÇÃO DO HERO

     O HTML/CSS/JS já estão preparados para:
     - iPhone preto premium;
     - mensagens automáticas;
     - 12 cards de benefícios;
     - 4 cards visíveis por vez.
  ========================================================= */
  hero: {
    iphone: {
      enabled: true,
      modelName: "iPhone preto premium",
      showInteractiveMessages: true,
      showRotatingCards: true
    },

    cards: {
      totalCards: 12,
      visibleCards: 4,
      rotationIntervalMs: 4300
    },

    chat: {
      enabled: true,
      loop: true,
      maxVisibleMessages: 6
    }
  },

  /* =========================================================
     13. CONTROLE DE TESTES

     Deixe false no site publicado.
     Use true apenas se quiser ver logs no console.
  ========================================================= */
  debug: {
    enabled: false,
    logConfig: false,
    logEvents: false,
    logFormData: false
  }
};

/* =========================================================
   DEBUG OPCIONAL
========================================================= */
if (
  window.MOVA_CONFIG.debug &&
  window.MOVA_CONFIG.debug.enabled &&
  window.MOVA_CONFIG.debug.logConfig
) {
  console.log("[MOVA CONFIG]", window.MOVA_CONFIG);
}