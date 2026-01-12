
console.log("Sistema de Regiones del Perú cargado correctamente.");

document.addEventListener('DOMContentLoaded', function () {
    var path = window.location.pathname;

    var enlaces = document.querySelectorAll('nav ul li a');

    enlaces.forEach(function (enlace) {
        if (path.includes(enlace.getAttribute('href'))) {
            enlace.style.fontWeight = 'bold';
            enlace.style.textDecoration = 'underline';
        }
    });
});
