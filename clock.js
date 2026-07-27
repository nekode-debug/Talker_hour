//Ocultamos la tarjeta por un momento
const elementoCard = document.querySelector('.card');
elementoCard.style.opacity = "1";

obtenerHoraActual(); //Llamamos a la función obtenerHoraActual para que se ejecute al cargar la página
//JavaScript tiene un objeto integrado llamado Date que nos permite trabajar con fechas y horas. Podemos crear un objeto Date y luego usar sus métodos para obtener la hora actual.
function obtenerHoraActual() {
    // Crear un objeto ahora que representa la fecha y hora actual
    const ahora = new Date();

    //Tiene algunos métodos como:
    let hours = ahora.getHours();    // devuelve la hora (0-23)
    let minutes = ahora.getMinutes();  // devuelve los minutos (0-59)
    let seconds = ahora.getSeconds();  // devuelve los segundos (0-59)

    //Guardar el valor de minutes para usarlo más adelante
    let minutes_saved = minutes;

    //Cambiar el texto de un elemento HTML desde JS
    const elementoHora = document.querySelector('.hour'); //Se usa esto para seleccionar el elemento HTML con la clase "hour"
    if(minutes < 10) {
        minutes = minutes.toString().padStart(2, "0"); //Se usa esto para agregar un cero delante de los minutos si son menores a 10
    }
    elementoHora.textContent = hours + ':' + minutes; //Se cambia el contenido del elemento HTML con la hora actual
    if(hours >= 6 && hours < 12) {
        const indicator = document.querySelector('.indicator');
        indicator.src = 'images/sol_mañana.png'; //Se cambia la imagen del indicador a la imagen del sol de la mañana

    } else if(hours >= 12 && hours < 18) {
        const indicator = document.querySelector('.indicator');
        indicator.src = 'images/sol_tarde.png'; //Se cambia la imagen del indicador a la imagen del sol de la tarde
    } else {
        const indicator = document.querySelector('.indicator');
        indicator.src = 'images/moon.png'; //Se cambia la imagen del indicador a la imagen del sol de la noche
    }

    //Anunciador de voz de la hora
    if(minutes_saved === 0 && seconds === 0) { //Si los minutos y segundos son 0, es decir, si es una hora exacta
        const mensaje = new SpeechSynthesisUtterance("Son las " + hours + " en punto"); //Se crea un mensaje de voz con la hora actual
        mensaje.lang = "es-MX"; // pronunciación en español
        speechSynthesis.speak(mensaje);
    }
}

//Repetir una acción cada cierto tiempo
let start = document.querySelector('button');
let idDelIntervalo = null; //No está corriendo
start.addEventListener('click', () => { 
    if(idDelIntervalo === null) {
        //setInterval(obtenerHoraActual, 1000);
        idDelIntervalo = setInterval(obtenerHoraActual, 1000); //Se ejecuta la función obtenerHoraActual cada segundo
        start.textContent = 'Stop';  //Se cambia el texto del botón a "Start"
    } else if(idDelIntervalo !== null) {
        clearInterval(idDelIntervalo);
        idDelIntervalo = null;
        start.textContent = 'Start'; //Se cambia el texto del botón a "Start"
    }

});
