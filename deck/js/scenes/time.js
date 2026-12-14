// Cena: time — o público entende quem executa hoje e quem chega com o investimento;
// o que ainda falta confirmar aparece às claras, nos marcadores tracejados.
Deck.scene('time', function (el, api) {
  var R = api.recipes;
  var tl = api.timeline();
  R.reveal(tl, el.querySelectorAll('.team-card'), { stagger: 0.1 });
  R.reveal(tl, el.querySelectorAll('.team-facts li'), { y: 16, stagger: 0.1, at: '-=0.3' });
  tl.addLabel('final');
  return { tl: tl };
});
