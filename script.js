let board = JSON.parse(localStorage.getItem('board')) || {
  fazer: [],
  fazendo: [],
  feito: []
};

// Adicionar tarefa
function salvarNome() {
  const input = document.getElementById('inputNome1');
  const valor = input.value.trim();
  if (!valor) return;

  if (board.fazer.includes(valor)) {
    alert("Tarefa já existe!");
    return;
  }

  board.fazer.push(valor);
  salvar();
  render();
  input.value = "";
}

// Salvar no localStorage
function salvar() {
  localStorage.setItem('board', JSON.stringify(board));
}

// Renderizar todas as colunas
function render() {
  renderColuna('colunaFazer', 'fazer');
  renderColuna('colunaFazendo', 'fazendo');
  renderColuna('colunaFeito', 'feito');
}

// Renderizar coluna com cards e botões
function renderColuna(id, tipo) {
  const coluna = document.getElementById(id);
  coluna.innerHTML = "";

  board[tipo].forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <span>${item}</span>
      <div class="botoes">
        ${tipo !== 'fazer' ? `<button onclick="mover('${tipo}', ${index}, -1)">⬅️</button>` : ""}
        ${tipo !== 'feito' ? `<button onclick="mover('${tipo}', ${index}, 1)">➡️</button>` : ""}
        <button onclick="deletar('${tipo}', ${index})">🗑️</button>
      </div>
    `;
    coluna.appendChild(card);
  });
}

// Mover card entre colunas
function mover(origem, index, direcao) {
  let item;
  if (origem === 'fazer') item = board.fazer.splice(index,1)[0];
  if (origem === 'fazendo') item = board.fazendo.splice(index,1)[0];
  if (origem === 'feito') item = board.feito.splice(index,1)[0];

  if (origem === 'fazer' && direcao === 1) board.fazendo.push(item);
  if (origem === 'fazendo' && direcao === 1) board.feito.push(item);
  if (origem === 'fazendo' && direcao === -1) board.fazer.push(item);
  if (origem === 'feito' && direcao === -1) board.fazendo.push(item);

  salvar();
  render();
}

// Deletar card
function deletar(tipo, index) {
  board[tipo].splice(index,1);
  salvar();
  render();
}

// Limpar tudo
function limparNome() {
  board = {fazer: [], fazendo: [], feito: []};
  salvar();
  render();
}

window.onload = render;