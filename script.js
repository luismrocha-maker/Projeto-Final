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
  var quantidadeMostrada = 0;

  for (var i = 0; i < transacoes.length; i++) {
    var item = transacoes[i];

    if (item.tipo == 'entrada') {
      totalEntradas = totalEntradas + item.valor;
    } else {
      totalSaidas = totalSaidas + item.valor;
    }

    if (filtro == 'todos' || item.tipo == filtro) {
      quantidadeMostrada = quantidadeMostrada + 1;

      var classeTag = 'tag-saida';
      var nomeTipo = 'Saída';

      if (item.tipo == 'entrada') {
        classeTag = 'tag-entrada';
        nomeTipo = 'Entrada';
      }

      htmlTabela = htmlTabela +
        '<tr>' +
          '<td>' + item.descricao + '</td>' +
          '<td>R$ ' + item.valor + '</td>' +
          '<td><span class="tag ' + classeTag + '">' + nomeTipo + '</span></td>' +
          '<td>' + item.data + '</td>' +
          '<td><button class="btn-excluir" onclick="excluirItem(' + i + ')">Excluir</button></td>' +
        '</tr>';
    }
  }

  listaTransacoes.innerHTML = htmlTabela;

  if (quantidadeMostrada == 0) {
    avisoVazio.style.display = 'block';
  } else {
    avisoVazio.style.display = 'none';
  }

  var saldo = totalEntradas - totalSaidas;

  elEntradas.innerHTML = 'R$ ' + totalEntradas;
  elSaidas.innerHTML = 'R$ ' + totalSaidas;
  elSaldo.innerHTML = 'R$ ' + saldo;

  if (saldo < 0) {
    elSaldo.style.color = '#f87171';
  } else {
    elSaldo.style.color = '#ffffff';
  }
}

function adicionarItem(evento) {
  evento.preventDefault();
  msgErro.innerHTML = '';

  var descricao = inputDescricao.value;
  var valor = Number(inputValor.value);
  var tipo = selectTipo.value;

  if (descricao == '') {
    msgErro.innerHTML = 'Preencha a descrição da movimentação.';
    return;
  }

  if (valor <= 0) {
    msgErro.innerHTML = 'Informe um valor maior que zero.';
    return;
  }

  var novoItem = {
    descricao: descricao,
    valor: valor,
    tipo: tipo,
    data: pegarDataHoje()
  };

  transacoes.push(novoItem);
  atualizarTela();
  form.reset();
}

function excluirItem(posicaoParaExcluir) {
  var novaLista = [];

  for (var i = 0; i < transacoes.length; i++) {
    if (i != posicaoParaExcluir) {
      novaLista.push(transacoes[i]);
    }
  }

  transacoes = novaLista;
  atualizarTela();
}

form.onsubmit = adicionarItem;
filtroTipo.onchange = atualizarTela;

atualizarTela();