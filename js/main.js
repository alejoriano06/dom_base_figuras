//capturamos los elementos
const figura = document.getElementById('figure');
const boton_circulo = document.getElementById('btnCircle');
function circulo(){
    figura.style.borderRadius = '100px';
    figura.style.background = 'red';
};

const boton_estrella = document.getElementById('btnStar');
function estrella(){
    figura.style.clipPath = "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)";
    figura.style.background = 'green';
};

const boton_gif = document.getElementById('btnGif');
function gif(){
    figura.style.backgroundImage = 'url("https://i.pinimg.com/originals/32/79/46/3279462667fb3498a6aa144e7cdea2ae.gif")';
};

const boton_animacion = document.getElementById('btnAnim');
function animacion(){
    figura.style.animation = 'animation 2s linear infinite'
};

const boton_mover_arriba = document.getElementById('btnMoveUp');
function moverArriba(){
    figura.style.position = "relative"; 
    figura.style.top = "-100px";
};

const boton_mover_abajo = document.getElementById('btnMoveDown');
function moverAbajo(){
    figura.style.position = "relative";
    figura.style.top = "100px";
};
const boton_mover_izquierda = document.getElementById('btnMoveLeft');
function moverIzquierda(){
    figura.style.transform = 'translateX(-200px)';
    
};
const boton_mover_derecha = document.getElementById('btnMoveRight');
function moverDerecha(){
    figura.style.transform = 'translateX(200px)';
};


const cambiarTitulo = document.getElementById('btnChangeTitle')
function changeMainTitle() {
    let title = document.getElementById('mainTitle');
    title.textContent = prompt('Ingrese el nuevo titulo')
}


const cambiarParrafo = document.getElementById('btnChangeParagraph')
function cambioParrafo() {
    let paragraph = document.getElementById('mainParagraph');
    paragraph.textContent = prompt('Ingrese el nuevo contenido del parrafo')
}
const añadirParrafo = document.getElementById('btnAddParagraph')
function agregarParrafo() {
    let nuevoTexto = prompt("Ingrese el texto del nuevo párrafo:");
    if (!nuevoTexto) {
        nuevoTexto = "Párrafo agregado dinámicamente."; 
    }

    let nuevoParrafo = document.createElement("p");
    nuevoParrafo.textContent = nuevoTexto;

    document.body.appendChild(nuevoParrafo); 
}

const eliminarParrafo = document.getElementById('btnRemoveParagraph')
function eliminarUltimoParrafo() {
    let parrafos = document.getElementsByTagName("p");
    if (parrafos.length > 0) {
        let ultimoParrafo = parrafos[parrafos.length - 1];
        ultimoParrafo.remove();
    } else {
        alert("No hay párrafos para eliminar.");
    }
}




const colorHEX = document.getElementById('btnHexColor');
function cambioColorHEX() {
    let element = document.getElementById('btnHexColor')
    element.style.background = prompt('Ingrese un color en hexagesimal para su figura')
}

const Figurass = document.getElementById('btnChooseFigure')
function elegirFigura() {
    let key = prompt("Ingrese la figura que desea (circulo, estrella, cuadrado)");

    let figure = document.getElementById("figure");

    // Limpiar clases anteriores
    figure.className = "box";

    switch (key?.toLowerCase()) {
        case "circulo":
            figure.classList.add("circle");
            break;
        case "estrella":
            figure.classList.add("star");
            break;
        case "cuadrado":
            figure.classList.add("square");
            break;
        default:
            alert("Figura no válida. Escriba: circulo, estrella o cuadrado.");
            break;
    }
}

const Imagen = document.getElementById('btnChangeImageNext')
function nextimage() {
    const imgs = [
        "img/imagen.jpg",
        "img/imagen2.jpg",
        "img/imagen3.jpg"
    ]
    const img = document.getElementById('mainImage');
    let currentImage = img.getAttribute('src')
    let siguiente = imgs[0]
    imgs.forEach((src, index) => {
        if (currentImage === imgs[index]) {
            if (index < imgs.length - 1) {
                siguiente = imgs[index + 1];
            } else {
                siguiente = imgs[0]
            }
        }
    });
    img.setAttribute('src', siguiente)
}


const btnPrevImage = document.getElementById('btnChangeImagePrev')
function prevImage() {
    const imgs = [
        "img/imagen.jpg",
        "img/imagen2.jpg",
        "img/imagen3.jpg"
    ]
    const img = document.getElementById('mainImage');
    let currentImage = img.getAttribute('src')
    let anterior = imgs[imgs.length - 1]
    imgs.forEach((src, index) => {
        if (currentImage === imgs[index]) {
            if (index > 0) {
                anterior = imgs[index - 1];
            } else {
                anterior = imgs[imgs.length - 1]
            }
        }
    });
    img.setAttribute('src', anterior)
}


const btnDisplayNone = document.getElementById('btnToggleImage')
function changeDisplayImage() {
    const img = document.getElementById('mainImage');
    img.classList.toggle('display')
}


const btnAlt = document.getElementById('btnChangeAlt');
function altPrompt() {
    const img = document.getElementById('mainImage')
    img.setAttribute('alt', prompt('ingrese el alt que quiere que tenga la imagen'))
}


const changeUrl = document.getElementById('btnChangeLink')
function changeLinkImg() {
    const siteToVisit = document.getElementById('mainLink')
    siteToVisit.setAttribute('href', prompt('Ingrese una Url'))
}


const setTarget = document.getElementById('btnOpenLink')
function setTargetA() {
    const siteTarget = document.getElementById('mainLink')
    siteTarget.setAttribute('target', '_blank')
    siteTarget.setAttribute('href', 'https://github.com/alejoriano06')
}


const btnRemoveHref = document.getElementById('btnDisableLink')
function disableLink() {
    const tagA = document.getElementById('mainLink')
    tagA.removeAttribute('href')
}





document.addEventListener('DOMContentLoaded', function(){
    boton_circulo.addEventListener('click', circulo);
    boton_estrella.addEventListener('click', estrella);
    boton_gif.addEventListener('click', gif);
    boton_animacion.addEventListener('click', animacion);
    boton_mover_arriba.addEventListener('click', moverArriba);
    boton_mover_abajo.addEventListener('click', moverAbajo);
    boton_mover_izquierda.addEventListener('click', moverIzquierda);
    boton_mover_derecha.addEventListener('click', moverDerecha);
    cambiarTitulo.addEventListener('click', changeMainTitle);
    cambiarParrafo.addEventListener('click', cambioParrafo);
    añadirParrafo.addEventListener('click',agregarParrafo);
    eliminarParrafo.addEventListener('click', eliminarUltimoParrafo);
    colorHEX.addEventListener('click', cambioColorHEX);
    Figurass.addEventListener('click', elegirFigura);
    Imagen.addEventListener('click', nextimage);
    btnPrevImage.addEventListener('click', prevImage);
    btnDisplayNone.addEventListener('click', changeDisplayImage);
    btnAlt.addEventListener('click', altPrompt);
    changeUrl.addEventListener('click', changeLinkImg);
    setTarget.addEventListener('click', setTargetA);
    btnRemoveHref.addEventListener('click', disableLink);
    
    
});

