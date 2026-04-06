document.addEventListener('DOMContentLoaded', () => {
  const list = document.querySelector('.list');
  const items = document.querySelectorAll('.item');
  const pontos = document.querySelectorAll('.ponto');
  const numeroIndicador = document.getElementById('numero-slide');

  if (!list || items.length === 0 || pontos.length === 0 || !numeroIndicador) return;

  let ativo = 0;
  const total = items.length;

  function renderizar() {
    list.style.transform = `translateX(-${ativo * (100 / total)}%)`;
    pontos.forEach((ponto, indice) => ponto.classList.toggle('ativo', indice === ativo));
    numeroIndicador.textContent = String(ativo + 1).padStart(2, '0');
  }

  function proximoSlide() {
    ativo = (ativo + 1) % total;
    renderizar();
  }

  pontos.forEach((ponto, indice) => {
    ponto.addEventListener('click', () => {
      ativo = indice;
      renderizar();
    });
  });

  renderizar();
  setInterval(proximoSlide, 5000);
});
