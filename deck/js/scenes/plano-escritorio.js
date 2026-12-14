// Cena: plano-escritorio — o público entende, passo a passo, como o B2B funciona:
// a empresa assina a partir de 3 kg/mês, recebe um moedor emprestado, recebe café torrado
// na semana e cada pacote traz o cartão do produtor.
// Painéis têm fundo opaco (scenes.css): cada etapa revelada cobre a anterior, só com receitas.
Deck.scene('plano-escritorio', function (el, api) {
  var R = api.recipes;
  var panels = el.querySelectorAll('.panel');

  var tl = api.timeline({ repeat: -1, repeatDelay: 0.5 });
  panels.forEach(function (p, i) {
    tl.addLabel('step' + i);
    R.reveal(tl, p, { y: 24, duration: 0.5 });
    R.hold(tl, i === panels.length - 1 ? 0.1 : 2.6);   // tempo de fala por etapa
  });
  tl.addLabel('final');
  R.hold(tl, 3);
  R.stepper(tl, api, '.step');                         // clique numa etapa assume o controle; R retoma o automático
  return { tl: tl };
});
