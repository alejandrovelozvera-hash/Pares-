/* =====================================================
   PARES — Configuración por entorno (público)
   -----------------------------------------------------
   IMPORTANTE: este sitio es 100% estático (HTML/CSS/JS).
   Todo lo que esté aquí es visible para cualquier visitante.
   NO coloques contraseñas, tokens ni claves privadas.

   - development: se activa en localhost / 127.0.0.1 / file://
   - production:  se activa en el dominio publicado (GitHub Pages)
   ===================================================== */
(function () {
  'use strict';

  var ENVIRONMENTS = {
    development: {
      name: 'development',
      debug: true,
      siteUrl: 'http://localhost:8080',
      email: 'ec.pares@gmail.com',
      whatsapp: '593994329876'
    },
    production: {
      name: 'production',
      debug: false,
      siteUrl: 'https://alejandrovelozvera-hash.github.io/Pares-/',
      email: 'ec.pares@gmail.com',
      whatsapp: '593994329876'
    }
  };

  var host = window.location.hostname;
  var isLocal =
    host === 'localhost' ||
    host === '127.0.0.1' ||
    window.location.protocol === 'file:';

  var config = isLocal ? ENVIRONMENTS.development : ENVIRONMENTS.production;

  // Configuración pública de solo lectura
  window.PARES_ENV = Object.freeze(config);

  // Aplica los datos de contacto del entorno actual
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-contact="whatsapp"]').forEach(function (a) {
      a.setAttribute('href', 'https://wa.me/' + config.whatsapp);
    });
    document.querySelectorAll('[data-contact="email"]').forEach(function (a) {
      a.setAttribute('href', 'mailto:' + config.email);
    });
  });
})();
