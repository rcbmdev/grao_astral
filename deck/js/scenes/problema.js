// Cena: problema — o público entende que cada opção de hoje entrega só uma coisa
// (barata, prática ou boa) e que a Grão Austral junta frescor, origem e plano para escritório.
Deck.scene('problema', function (el, api) {
  var R = api.recipes;
  var tl = api.timeline();
  R.reveal(tl, el.querySelectorAll('.alt'), { stagger: 0.15 });
  R.hold(tl, 1.5);                                   // tempo para ler as três opções
  R.reveal(tl, el.querySelector('.ours'), { y: 30 });
  R.reveal(tl, el.querySelectorAll('.ours li'), { y: 16, stagger: 0.12, at: '-=0.3' });
  R.pulse(tl, el.querySelector('.ours'));
  tl.addLabel('final');
  return { tl: tl };
});
