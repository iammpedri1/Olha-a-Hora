const botoesFiltro = document.querySelectorAll('.botao-filtro');
const cardsProduto = document.querySelectorAll('#product-grid .card');
const campoBusca = document.getElementById('procurar-produto');
const semResultados = document.getElementById('sem-resultados');

let filtroAtivo = 'todos';

function atualizarCatalogo() {
  const termoBusca = campoBusca.value.trim().toLowerCase();
  let visiveis = 0;

  cardsProduto.forEach((card) => {
    const combinaCategoria = filtroAtivo === 'todos' || card.dataset.category === filtroAtivo;
    const combinaBusca = card.querySelector('h3').textContent.toLowerCase().includes(termoBusca);
    const mostrar = combinaCategoria && combinaBusca;
    card.style.display = mostrar ? '' : 'none';
    if (mostrar) visiveis += 1;
  });

  semResultados.hidden = visiveis !== 0;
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

// Carrinho simples, só nesta página (sem checkout).
const listaCarrinho = document.getElementById('cart-items');
const totalCarrinho = document.getElementById('cart-total');
const carrinhoVazio = document.getElementById('cart-empty');
const contador = document.getElementById('cart-count');
const itens = [];

const formatar = (valor) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

function desenharCarrinho() {
  listaCarrinho.innerHTML = '';
  itens.forEach((item, indice) => {
    const li = document.createElement('li');
    const nome = document.createElement('span');
    nome.className = 'item-nome';
    nome.textContent = item.nome;
    const preco = document.createElement('span');
    preco.className = 'item-preco';
    preco.textContent = formatar(item.preco);
    const remover = document.createElement('button');
    remover.type = 'button';
    remover.className = 'remover';
    remover.textContent = 'Remover';
    remover.addEventListener('click', () => {
      itens.splice(indice, 1);
      desenharCarrinho();
    });
    li.append(nome, preco, remover);
    listaCarrinho.appendChild(li);
  });

  const total = itens.reduce((soma, item) => soma + item.preco, 0);
  totalCarrinho.textContent = formatar(total);
  carrinhoVazio.hidden = itens.length !== 0;
  contador.hidden = itens.length === 0;
  contador.textContent = String(itens.length);
}

document.querySelectorAll('[data-buy]').forEach((botao) => {
  botao.addEventListener('click', () => {
    const card = botao.closest('.card');
    itens.push({ nome: card.dataset.name, preco: Number(card.dataset.price) });
    desenharCarrinho();
    botao.textContent = 'Adicionado';
    setTimeout(() => { botao.textContent = 'Comprar'; }, 1200);
  });
});
