var form = document.getElementById('form-transacao');
var inputDescricao = document.getElementById('descricao');
var inputValor = document.getElementById('valor');
var selectTipo = document.getElementById('tipo');
var msgErro = document.getElementById('mensagem-erro');

var listaTransacoes = document.getElementById('lista-transacoes');
var avisoVazio = document.getElementById('aviso-vazio');
var filtroTipo = document.getElementById('filtro-tipo');

var elEntradas = document.getElementById('valor-entradas');
var elSaidas = document.getElementById('valor-saidas');
var elSaldo = document.getElementById('valor-saldo');

var transacoes = [];

function carregarDados() {
  var dados = localStorage.getItem('nilsonbank_dados');
  if (dados != null) {
    transacoes = JSON.parse(dados);
  }
}

function salvarDados() {
  localStorage.setItem('nilsonbank_dados', JSON.stringify(transacoes));
}

function pegarDataHoje() {
  var hoje = new Date();
  var dia = hoje.getDate();
  var mes = hoje.getMonth() + 1;
  var ano = hoje.getFullYear();

  if (dia < 10) {
    dia = '0' + dia;
  }
  if (mes < 10) {
    mes = '0' + mes;
  }

  return dia + '/' + mes + '/' + ano;
}

function atualizarTela() {
  var totalEntradas = 0;
  var totalSaidas = 0;
  var filtro = filtroTipo.value;
  var htmlTabela = '';
  var contador = 0;

  for (var i = 0; i < transacoes.length; i++) {
    var item = transacoes[i];

    if (item.tipo == 'entrada') {
      totalEntradas = totalEntradas + item.valor;
    } else {
      totalSaidas = totalSaidas + item.valor;
    }

    if (filtro == 'todos' || item.tipo == filtro) {
      contador = contador + 1;

      var classe = 'tag-saida';
      var textoTipo = 'Saída';

      if (item.tipo == 'entrada') {
        classe = 'tag-entrada';
        textoTipo = 'Entrada';
      }

      var valorFormatado = 'R$ ' + item.valor.toFixed(2).replace('.', ',');

      htmlTabela = htmlTabela +
        '<tr>' +
          '<td>' + item.descricao + '</td>' +
          '<td>' + valorFormatado + '</td>' +
          '<td><span class="tag ' + classe + '">' + textoTipo + '</span></td>' +
          '<td>' + item.data + '</td>' +
          '<td><button class="btn-excluir" onclick="excluirItem(' + i + ')">Excluir</button></td>' +
        '</tr>';
    }
  }

  listaTransacoes.innerHTML = htmlTabela;

  if (contador == 0) {
    avisoVazio.style.display = 'block';
  } else {
    avisoVazio.style.display = 'none';
  }

  var saldo = totalEntradas - totalSaidas;

  elEntradas.textContent = 'R$ ' + totalEntradas.toFixed(2).replace('.', ',');
  elSaidas.textContent = 'R$ ' + totalSaidas.toFixed(2).replace('.', ',');
  elSaldo.textContent = 'R$ ' + saldo.toFixed(2).replace('.', ',');

  if (saldo < 0) {
    elSaldo.style.color = '#dc2626';
  } else {
    elSaldo.style.color = '#111111';
  }
}

function adicionarItem(evento) {
  evento.preventDefault();
  msgErro.textContent = '';

  var descricao = inputDescricao.value.trim();
  var valor = parseFloat(inputValor.value);
  var tipo = selectTipo.value;

  if (descricao == '') {
    msgErro.textContent = 'Preencha a descrição da movimentação.';
    return;
  }

  if (isNaN(valor) || valor <= 0) {
    msgErro.textContent = 'Informe um valor maior que zero.';
    return;
  }

  var novoItem = {
    descricao: descricao,
    valor: valor,
    tipo: tipo,
    data: pegarDataHoje()
  };

  transacoes.push(novoItem);
  salvarDados();
  atualizarTela();

  form.reset();
}

function excluirItem(posicao) {
  transacoes.splice(posicao, 1);
  salvarDados();
  atualizarTela();
}

form.addEventListener('submit', adicionarItem);
filtroTipo.addEventListener('change', atualizarTela);

carregarDados();
atualizarTela();