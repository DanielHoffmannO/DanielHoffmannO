'use strict';

// Linha que "digita" comandos na página inicial. Sem animação se a pessoa pediu menos movimento.
(function () {
  const el = document.getElementById('typed');
  if (!el || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;

  const lines = ['./backend --dotnet', 'docker compose up -d', 'cargo run --bin server', 'rabbitmq --microsservicos', './robotica --desde 2013'];
  let line = 0;
  let size = lines[0].length;
  let deleting = true;

  function tick() {
    size += deleting ? -1 : 1;
    el.textContent = lines[line].slice(0, size);
    let wait = deleting ? 35 : 70;
    if (!deleting && size === lines[line].length) { deleting = true; wait = 1800; }
    else if (deleting && size === 0) { deleting = false; line = (line + 1) % lines.length; wait = 300; }
    setTimeout(tick, wait);
  }

  setTimeout(tick, 2200);
})();
