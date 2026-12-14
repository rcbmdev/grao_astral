// Cena: capa — o público entende que a Grão Austral leva café especial rastreável
// do produtor ao escritório, e que veio pedir R$ 1,5 milhão.
Deck.scene('capa', function (el, api) {
  var R = api.recipes;
  var tl = api.timeline();
  R.reveal(tl, el.querySelector('.kicker'), { y: 20 });
  R.splitChars(tl, el.querySelector('.hero-title'), { at: '-=0.3' });
  R.reveal(tl, el.querySelectorAll('.lead, .byline'), { at: '-=0.2' });
  tl.addLabel('final');
  return { tl: tl };
});
