const botoesFiltro = document.querySelectorAll('.botao-filtro');
const cardsProduto = document.querySelectorAll('#grade-produtos .card');
const campoBusca = document.getElementById('procurar-produto');
const semResultados = document.getElementById('sem-resultados');

let filtroAtivo = 'todos';

// Ignora acentos, maiúsculas e espaços repetidos na busca.
function normalizarTexto(texto) {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function atualizarCatalogo() {
  const termoBusca = normalizarTexto(campoBusca.value);
  let visiveis = 0;

  cardsProduto.forEach((card) => {
    const combinaCategoria = filtroAtivo === 'todos' || card.dataset.categoria === filtroAtivo;
    const combinaBusca = normalizarTexto(card.querySelector('h3').textContent).includes(termoBusca);
    const mostrar = combinaCategoria && combinaBusca;
    card.hidden = !mostrar;
    if (mostrar) visiveis += 1;
  });

  semResultados.hidden = visiveis !== 0;
}

botoesFiltro.forEach((botao) => {
  botao.addEventListener('click', () => {
    botoesFiltro.forEach((b) => {
      b.classList.remove('ativo');
      b.setAttribute('aria-pressed', 'false');
    });
    botao.classList.add('ativo');
    botao.setAttribute('aria-pressed', 'true');
    filtroAtivo = botao.dataset.filtro;
    atualizarCatalogo();
  });
});

campoBusca.addEventListener('input', atualizarCatalogo);

// Carrinho simples, só nesta página (sem checkout).
const listaCarrinho = document.getElementById('carrinho-itens');
const totalCarrinho = document.getElementById('carrinho-total');
const carrinhoVazio = document.getElementById('carrinho-vazio');
const contador = document.getElementById('contador-carrinho');
const itens = [];

const formatarPreco = (valor) =>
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
    preco.textContent = formatarPreco(item.preco);
    const remover = document.createElement('button');
    remover.type = 'button';
    remover.className = 'remover';
    remover.textContent = 'Remover';
    remover.setAttribute('aria-label', `Remover ${item.nome} das compras`);
    remover.addEventListener('click', () => {
      itens.splice(indice, 1);
      desenharCarrinho();
    });
    li.append(nome, preco, remover);
    listaCarrinho.appendChild(li);
  });

  const total = itens.reduce((soma, item) => soma + item.preco, 0);
  totalCarrinho.textContent = formatarPreco(total);
  carrinhoVazio.hidden = itens.length !== 0;
  contador.hidden = itens.length === 0;
  contador.textContent = String(itens.length);
}

document.querySelectorAll('[data-comprar]').forEach((botao) => {
  botao.addEventListener('click', () => {
    const card = botao.closest('.card');
    itens.push({ nome: card.querySelector('h3').textContent, preco: Number(card.dataset.preco) });
    desenharCarrinho();
    botao.textContent = 'Adicionado';
    clearTimeout(botao.temporizador);
    botao.temporizador = setTimeout(() => { botao.textContent = 'Comprar'; }, 1200);
  });
});
