const botaoMenu = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");
const botaoDropdown = document.querySelector(".dropdown-toggle");
const submenu = document.querySelector(".submenu");

botaoMenu.addEventListener("click", function () {
    const aberto = menu.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", aberto);
});

botaoDropdown.addEventListener("click", function () {
    submenu.hidden = !submenu.hidden;
    botaoDropdown.setAttribute("aria-expanded", !submenu.hidden);
});