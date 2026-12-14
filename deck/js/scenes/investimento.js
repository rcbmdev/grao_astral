// Cena: investimento — o público entende o valor em destaque e do que ele é feito, linha a linha.
// Pitch: quanto pedimos e para onde vai cada real (quase metade para vender a empresas).
// Proposta para cafeterias: o mínimo do plano Escritório e o que vem incluído nele.
// Usada pelos dois decks: o número de cada item vem do HTML (data-count, data-prefix, data-suffix, data-decimals).
Deck.scene('investimento', function (el, api) {
  var R = api.recipes;
  var tl = api.timeline();

  function count(n, opts) {
    if (!n || n.dataset.count === undefined) return;   // texto sem número só aparece, sem contar
    var o = { prefix: n.dataset.prefix, suffix: n.dataset.suffix, decimals: n.dataset.decimals ? Number(n.dataset.decimals) : 0 };
    for (var k in opts) o[k] = opts[k];
    R.countUp(tl, n, Number(n.dataset.count), o);
  }

  // 1. o valor em destaque
  R.reveal(tl, el.querySelector('.invest-ask'), { y: 30 });
  count(el.querySelector('.invest-ask .stat-value'), { duration: 1.4, at: '-=0.4' });
  R.hold(tl, 0.5);

  // 2. do que ele é feito: linha a linha, cada número contando
  var rows = el.querySelectorAll('.uses li');
  R.reveal(tl, rows, { y: 20, stagger: 0.3 });
  rows.forEach(function (row, i) {
    count(row.querySelector('.use-pct'), { duration: 0.9, at: '<' + (i === 0 ? 0 : 0.3) });
  });
  tl.addLabel('final', '+=0.2');
  return { tl: tl };
});
