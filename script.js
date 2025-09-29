let valor = 100; //Se puede cambiar el valor asi te muestra el segundo mensaje

const mensajeElemento = document.getElementById("mensaje");
const ejecutarBtn = document.getElementById("ejecutarBtn");
const resultBox = document.getElementById("resultBox");

function verificarValor() {
    resultBox.classList.remove('success', 'error');
    mensajeElemento.textContent = "";

    if (valor === 100) {
        mensajeElemento.innerHTML = "Correcto! El valor es exactamente igual a 100.";
        resultBox.classList.add('success');
    } else {
        mensajeElemento.textContent = "?? Lo siento, el valor no es 100.";
        resultBox.classList.add('error'); 
    }
}

ejecutarBtn.addEventListener("click", verificarValor);