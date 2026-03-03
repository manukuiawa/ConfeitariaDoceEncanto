
// Seleciona todos os elementos com .reveal
const reveals = document.querySelectorAll('.reveal');

function revealSection() {
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const elementVisible = 150; // quando começar a aparecer

    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add('active');
    } else {
      reveals[i].classList.remove('active');
    }
  }
}

window.addEventListener('scroll', revealSection);


window.addEventListener('load', revealSection);