var lista = [
  { nome: 'Casaco tamanho 7 anos', qtd: 2, status: 'Pendente' },
  { nome: 'Cobertor infantil', qtd: 1, status: 'Pendente' },
  { nome: 'Meias infantis', qtd: 10, status: 'Recebido' }
];
var indiceEditando = -1;

function mostrarLista() {
  var html = '';
  var pendentes = 0;

  for (var i = 0; i < lista.length; i++) {
    if (lista[i].status == 'Pendente') {
      pendentes++;
    }
    html += '<div class="linha-tabela">'
      + '<strong>' + lista[i].nome + '</strong>'
      + '<span>' + lista[i].qtd + '</span>'
      + '<span>' + lista[i].status + '</span>'
      + '<div class="acoes-linha">'
      + '<button class="botao botao-editar botao-pequeno" onclick="iniciarEdicao(' + i + ')">Editar</button>'
      + '<button class="botao botao-excluir botao-pequeno" onclick="excluirNecessidade(' + i + ')">Excluir</button>'
      + '<button class="botao botao-primario botao-pequeno" onclick="marcarComoAtendido(' + i + ')">Recebido</button>'
      + '</div></div>';
  }

  document.getElementById('tabela-itens-ong').innerHTML = html;
  document.getElementById('kpi-pendentes').textContent = pendentes;
  document.getElementById('kpi-campanhas').textContent = lista.length;
}

function salvarNecessidade() {
  var nome = document.getElementById('crud-nome').value;
  var qtd = document.getElementById('crud-qtd').value;
  if (nome == '' || qtd < 1) return;

  if (indiceEditando == -1) {
    lista.push({ nome: nome, qtd: qtd, status: 'Pendente' });
  } else {
    lista[indiceEditando].nome = nome;
    lista[indiceEditando].qtd = qtd;
    indiceEditando = -1;
  }

  cancelarEdicao();
  mostrarLista();
}

function iniciarEdicao(i) {
  indiceEditando = i;
  document.getElementById('crud-nome').value = lista[i].nome;
  document.getElementById('crud-qtd').value = lista[i].qtd;
  document.getElementById('btn-salvar-crud').textContent = 'Salvar';
  document.getElementById('btn-cancelar-crud').style.display = 'inline-flex';
}

function cancelarEdicao() {
  indiceEditando = -1;
  document.getElementById('crud-nome').value = '';
  document.getElementById('crud-qtd').value = 1;
  document.getElementById('btn-salvar-crud').textContent = 'Adicionar';
  document.getElementById('btn-cancelar-crud').style.display = 'none';
}

function excluirNecessidade(i) {
  lista.splice(i, 1);
  mostrarLista();
}

function marcarComoAtendido(i) {
  lista[i].status = 'Recebido';
  mostrarLista();
}

mostrarLista();
