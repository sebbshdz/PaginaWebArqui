// Menú para celular
const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", function () {
    menu.classList.toggle("open");
});

// Se cierra el menú al darle clic a una opción
menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        menu.classList.remove("open");
    });
});

// Cambiar entre tema claro y oscuro
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    const esOscuro = document.body.classList.contains("dark");
    themeBtn.textContent = esOscuro ? "☀️" : "🌙";
});
