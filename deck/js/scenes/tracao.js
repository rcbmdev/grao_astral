// Cena: tracao — o público entende que o produto já vende: os assinantes quase triplicaram
// em 12 meses (900 → 2.400), a receita recorrente é de R$ 168 mil/mês, e o churn de 4,5% está às claras.
Deck.scene('tracao', function (el, api) {
  var R = api.recipes;
  var tl = api.timeline();

  // 1. o número principal sobe de 900 para 2.400 (o ponto de partida é o de 12 meses atrás)
  var main = el.querySelector('.stat-main .stat-value');
  R.reveal(tl, el.querySelector('.stat-main'), { y: 30 });
  R.countUp(tl, main, Number(main.dataset.count), { from: Number(main.dataset.from), duration: 2, at: '-=0.3' });
  R.hold(tl, 0.6);

  // 2. as métricas de apoio entram em cascata, cada uma contando a partir de zero
  var cards = el.querySelectorAll('.stat-grid .stat');
  R.reveal(tl, cards, { stagger: 0.15 });
  el.querySelectorAll('.stat-grid [data-count]').forEach(function (n, i) {
    R.countUp(tl, n, Number(n.dataset.count), {
      prefix: n.dataset.prefix, suffix: n.dataset.suffix,
      decimals: n.dataset.decimals ? Number(n.dataset.decimals) : 0,
      duration: 1.2, at: '<' + (i === 0 ? 0 : 0.15)
    });
  });
  tl.addLabel('final', '+=0.2');
  return { tl: tl };
});
