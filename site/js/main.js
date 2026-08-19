// STUDIO NIDO ALENCAR — scripts da landing page
// Rastreio de cliques de WhatsApp (evento click_whatsapp — conecte ao GA4/Pixel quando instalar)
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('a[href*="wa.me"]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (typeof gtag === 'function') {
        gtag('event', 'click_whatsapp', { origem: link.dataset.origem || 'geral' });
      }
      if (typeof fbq === 'function') {
        fbq('trackCustom', 'ClickWhatsApp', { origem: link.dataset.origem || 'geral' });
      }
    });
  });

  // FAQ: fecha os outros itens ao abrir um
  var itens = document.querySelectorAll('.faq-item');
  itens.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) {
        itens.forEach(function (outro) { if (outro !== item) outro.open = false; });
      }
    });
  });
});
