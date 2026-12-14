// Cena: confianca — o público (rede de cafeterias) entende que a Grão Austral já entrega café
// todo mês, com regularidade: 2.400 assinantes, 18 produtores parceiros, torrefação própria desde 2023.
Deck.scene('confianca', function (el, api) {
  var R = api.recipes;
  var tl = api.timeline();
  R.reveal(tl, el.querySelectorAll('.stats .stat'), { y: 30, stagger: 0.2 });
  el.querySelectorAll('.stats [data-count]').forEach(function (n, i) {
    R.countUp(tl, n, Number(n.dataset.count), { duration: 1.4, at: '<' + (i === 0 ? 0.1 : 0.2) });
  });
  R.reveal(tl, el.querySelector('.lead'), { y: 16, at: '-=0.4' });
  tl.addLabel('final', '+=0.2');
  return { tl: tl };
});
