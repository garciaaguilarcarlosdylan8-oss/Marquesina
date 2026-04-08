const marquesina = document.getElementById("marquesina");

let posicion = window.innerWidth;

function animar() {
    posicion--;

    if (posicion < -marquesina.offsetWidth) {
        posicion = window.innerWidth;
    }

    marquesina.style.left = posicion + "px";

    requestAnimationFrame(animar);
}

animar();