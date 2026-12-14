// Cena: solucao — o público entende que o café faz um caminho curto e visível
// (produtor → torra → entrega → escritório) e chega com no máximo 7 dias de torra.
Deck.scene('solucao', function (el, api) {
  var R = api.recipes;

  // entrada: a linha se desenha, as etapas aparecem em ordem, depois o cartão do produtor
  var intro = api.timeline();
  R.drawPath(intro, el.querySelector('.flow-lines path'), { duration: 1.2 });
  R.reveal(intro, el.querySelectorAll('.flow-node'), { stagger: 0.12, at: 0.2 });
  R.reveal(intro, el.querySelector('.lead'), { y: 20, at: '-=0.2' });
  intro.addLabel('final');

  // demonstração em loop: um pacote percorre o caminho enquanto o palestrante fala
  var loop = api.timeline({ repeat: -1, repeatDelay: 1, delay: 1.6 });
  R.flow(loop, el.querySelector('.flow'), '.flow-node', { hold: 0.7, travel: 0.7 });
  loop.addLabel('final');
  R.hold(loop, 1.5);
  return { tl: loop };
});
