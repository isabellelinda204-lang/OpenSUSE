// pega os elementos principais do slider
const items = document.querySelectorAll('.slider .list .item'); // todos os slides
const thumbs = document.querySelectorAll('.thumbnail .item');   // todas as miniaturas
const next = document.getElementById('next');                  // botão de avançar
const prev = document.getElementById('prev');                  // botão de voltar

let index = 0;                 // slide atual
let total = items.length;      // quantidade total de slides

// função que mostra o slide certo
function show() {
  // remove a classe active do slide atual e da miniatura atual
  document.querySelector('.slider .item.active')?.classList.remove('active');
  document.querySelector('.thumbnail .item.active')?.classList.remove('active');

  // adiciona a classe active pro slide e miniatura do index atual
  items[index].classList.add('active');
  thumbs[index].classList.add('active');
}

// auto-play, troca de slide a cada 5 segundos
let auto = setInterval(() => next.click(), 5000);

// clique nas miniaturas
thumbs.forEach((t, i) => {
  t.onclick = () => {
    index = i; // muda o slide pro que foi clicado
    show();    // mostra o slide
  };
});
