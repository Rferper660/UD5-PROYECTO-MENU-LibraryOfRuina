var boton = document.querySelector("#boton-hamburguesa");
var lista = document.querySelector("#lista-enlaces");

boton.addEventListener("click", function() {
    lista.classList.toggle("lista-abierta");
});

var enlaces = document.querySelectorAll(".nav-link");
for (var i = 0; i < enlaces.length; i++) {
    enlaces[i].addEventListener("click", function() {
        lista.classList.remove("lista-abierta");
    });
}