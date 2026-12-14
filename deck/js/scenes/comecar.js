// Cena: comecar — o público entende que o primeiro passo é pequeno: uma degustação com a equipe,
// depois um primeiro pedido a partir de 3 kg, e só então o ajuste loja a loja.
Deck.scene('comecar', function (el, api) {
  var R = api.recipes;
  var tl = api.timeline();
  R.drawPath(tl, el.querySelector('.path-line path'), { duration: 1.6 });
  R.reveal(tl, el.querySelectorAll('.path-steps li'), { y: 24, stagger: 0.45, at: 0.1 });
  R.reveal(tl, el.querySelector('.todo'), { y: 12, at: '-=0.1' });
  tl.addLabel('final');
  R.pulse(tl, el.querySelector('.path-steps li b'), { repeat: 1 });   // depois de 'final': marca o passo 1 ao vivo
  return { tl: tl };
});
