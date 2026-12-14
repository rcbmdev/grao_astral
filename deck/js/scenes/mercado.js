// Cena: mercado — o público entende que a meta de 300 empresas é o menor círculo dentro
// dos escritórios do Sul, e que o tamanho dos círculos maiores ainda depende de pesquisa.
Deck.scene('mercado', function (el, api) {
  var R = api.recipes;
  var tl = api.timeline();

  // do maior para o menor: cada círculo se desenha junto com a sua legenda
  R.drawPath(tl, el.querySelectorAll('.ring'), { duration: 1.1, stagger: 0.5 });
  R.reveal(tl, el.querySelectorAll('.market-legend li'), { y: 20, stagger: 0.5, at: 0.3 });

  // a única cifra com fonte (o plano da empresa) conta no fim
  var goal = el.querySelector('.lg-value');
  R.countUp(tl, goal, Number(goal.dataset.count), { suffix: goal.dataset.suffix, duration: 1.2, at: '-=0.4' });
  tl.addLabel('final');
  return { tl: tl };
});
