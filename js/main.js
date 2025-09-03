//capturamos los elementos
const figura = document.getElementById('figure');
const boton_circulo = document.getElementById('btnCircle');
function circulo(){
    figura.style.borderRadius = '100px';
    figura.style.background = 'red';
}

const boton_estrella = document.getElementById('btnStar');
function estrella(){
    figura.style.clipPath = "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)";
    figura.style.background = 'green';
}

const boton_gif = document.getElementById('btnGif');
function gif(){
    figura.style.backgroundImage = 'url("https://i.pinimg.com/originals/32/79/46/3279462667fb3498a6aa144e7cdea2ae.gif")';
}

const boton_animacion = document.getElementById('btnAnim');
function animacion(){
    figura.style.animation = 'animation 2s linear infinite'
}

document.addEventListener('DOMContentLoaded', function(){
    boton_circulo.addEventListener('click', circulo);
    boton_estrella.addEventListener('click', estrella);
    boton_gif.addEventListener('click', gif);
    boton_animacion.addEventListener('click', animacion);
});

