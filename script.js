const hamburger = document.querySelector(".hamburger");

const nav = document.querySelector(".navbar");

hamburger.addEventListener("click", () => 
nav.classList.toggle("active"))


// Seleciona todos os links do menu
const menuLinks = document.querySelectorAll('.menu a');

// Quando o cliente clicar em qualquer link, o menu fecha
menuLinks.forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
  });
});
