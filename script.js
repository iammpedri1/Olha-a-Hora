const botoesFiltro = document.querySelectorAll('.botao-filtro');
const cardsProduto = document.querySelectorAll('#product-grid .product-card');
const campoBusca = document.getElementById('procurar-produto');

let filtroAtivo = 'todos';

function atualizarCatalogo() {
  const termoBusca = campoBusca.value.trim().toLowerCase();

  cardsProduto.forEach((card) => {
    const categoria = card.dataset.category;
    const titulo = card.querySelector('h3').textContent.toLowerCase();

    const combinaCategoria = filtroAtivo === 'todos' || categoria === filtroAtivo;
    const combinaBusca = titulo.includes(termoBusca);

    card.style.display = combinaCategoria && combinaBusca ? '' : 'none';
  });
}

botoesFiltro.forEach((botao) => {
  botao.addEventListener('click', () => {
    botoesFiltro.forEach((b) => b.classList.remove('is-active'));
    botao.classList.add('is-active');

    filtroAtivo = botao.dataset.filter;
    atualizarCatalogo();
  });
});

campoBusca.addEventListener('input', atualizarCatalogo);