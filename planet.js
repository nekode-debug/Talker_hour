//Variables de posición 
    let imagen = document.querySelector('.background-image');     // Seleccionamos la imagen de fondo
    let posX = 0;    // posición horizontal inicial
    let posY = 0;      // posición vertical inicial
    let velX = 2;      // se mueve 2px hacia la derecha en cada paso
    let velY = 2;      // se mueve 2px hacia abajo en cada paso

//Función para mover la imagen
function moverImagen() {
    

    //Actualizar la posición de la imagen
    posX += velX; //Aumenta la posición horizontal en 2px
    posY += velY; //Aumenta la posición vertical en 2px

    //Actualizar la posición de la imagen en el CSS
    imagen.style.left = posX + "px";
    imagen.style.top = posY + "px";

    //Si la imagen llega al borde de la ventana, cambia la dirección
    if(posX + imagen.width >= window.innerWidth || posX <= 0) { //Si la posición horizontal de la imagen es mayor o igual al ancho de la ventana o menor o igual a 0
        velX = -velX; //Cambia la dirección horizontal
    }
    if(posY + imagen.height >= window.innerHeight || posY <= 0) { //Si la posición vertical de la imagen es mayor o igual al alto de la ventana o menor o igual a 0
        velY = -velY; //Cambia la dirección vertical
    }
}

//Repetir una acción cada cierto tiempo
let begin = document.querySelector('button');
let idIntervalo = null; //No está corriendo
begin.addEventListener('click', () => { 
    if(idIntervalo === null) {
        //setInterval(moverImagen, 1000);
        idIntervalo = setInterval(moverImagen, 20); //Se ejecuta la función moverImagen cada segundo
    } else if(idIntervalo !== null) {
        clearInterval(idIntervalo);
        idIntervalo = null;
    }

});
