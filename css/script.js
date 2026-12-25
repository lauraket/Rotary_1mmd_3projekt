const menuKnap = document.querySelector(".menu-knap");
const menu = document.querySelector("#hovedmenu");
const soegKnap = document.querySelector(".soeg-knap");
const soegeForm = document.querySelector(".soeg");
const status = document.querySelector(".soeg-status");

if (menuKnap && menu) {
    menuKnap.addEventListener("click", function () {
        const aaben = menu.classList.toggle("aaben");
        menuKnap.setAttribute("aria-expanded", aaben);
        menuKnap.setAttribute("aria-label", aaben ? "Luk menu" : "Åbn menu");
    });
}
