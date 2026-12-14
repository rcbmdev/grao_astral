// Cena: fechamento — o público sai com três pontos (já vende; o escritório não tem opção
// fresca e rastreável; R$ 1,5 milhão leva o café a 300 empresas) e sabe como continuar a conversa.
Deck.scene('fechamento', function (el, api) {
  var R = api.recipes;
  var tl = api.timeline();
  R.reveal(tl, el.querySelector('.kicker'), { y: 20 });
  R.splitChars(tl, el.querySelector('.hero-title'), { at: '-=0.3' });
  R.reveal(tl, el.querySelectorAll('.recap li'), { y: 24, stagger: 0.25, at: '-=0.1' });
  R.reveal(tl, el.querySelector('.contact'), { y: 16 });
  tl.addLabel('final');
  return { tl: tl };
});
