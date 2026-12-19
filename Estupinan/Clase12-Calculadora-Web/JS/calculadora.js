// Elementos de la pantalla

const operacion = document.getElementById("operacion");
const resultado = document.getElementById("resultado");

// Variables principales

let valorActual = "0";
let primerNumero = null;
let operador = null;
let esperandoSegundoNumero = false;

// Símbolos de las operaciones

const simbolos = {
    "+": "+",
    "-": "−",
    "*": "×",
    "/": "÷"
};

// Formatear resultados

function formatear(numero) {

    return String(Number(numero.toPrecision(12)));

}

// Actualizar pantalla

function actualizarPantalla() {

    if (operador !== null) {

        let expresion =
            formatear(primerNumero) +
            " " + simbolos[operador] + " " +
            (esperandoSegundoNumero ? "" : valorActual);

        operacion.textContent = expresion;

        if (!esperandoSegundoNumero) {

            const segundoNumero = parseFloat(valorActual);

            let calculo;

            switch (operador) {

                case "+":
                    calculo = primerNumero + segundoNumero;
                    break;

                case "-":
                    calculo = primerNumero - segundoNumero;
                    break;

                case "*":
                    calculo = primerNumero * segundoNumero;
                    break;

                case "/":

                    calculo = segundoNumero === 0
                        ? null
                        : primerNumero / segundoNumero;

                    break;

            }

            resultado.textContent = calculo === null
                ? "Error"
                : formatear(calculo);

        } else {

            resultado.textContent = "";

        }

    } else {

        operacion.textContent = valorActual;
        resultado.textContent = "";

    }

}

// Ingresar números

function ingresarNumero(numero) {

    if (valorActual === "Error" ||
        (esperandoSegundoNumero && operador === null)) {

        valorActual = numero;
        esperandoSegundoNumero = false;

    } else if (esperandoSegundoNumero) {

        valorActual = numero;
        esperandoSegundoNumero = false;

    } else {

        valorActual = valorActual === "0"
            ? numero
            : valorActual + numero;

    }

    actualizarPantalla();

}

// Ingresar decimales

function ingresarDecimal() {

    if (valorActual === "Error") {

        valorActual = "0.";
        esperandoSegundoNumero = false;

    } else if (esperandoSegundoNumero) {

        valorActual = "0.";
        esperandoSegundoNumero = false;

    } else if (!valorActual.includes(".")) {

        valorActual += ".";

    }

    actualizarPantalla();

}

// Seleccionar operador

function seleccionarOperador(nuevoOperador) {

    if (valorActual === "Error") return;

    if (operador !== null && !esperandoSegundoNumero) {

        calcular();

    }

    primerNumero = parseFloat(valorActual);

    operador = nuevoOperador;

    esperandoSegundoNumero = true;

    actualizarPantalla();

}

// Realizar operaciones

function calcular() {

    if (operador === null || esperandoSegundoNumero) {
        return;
    }

    const segundoNumero = parseFloat(valorActual);

    const expresionFinal =
        formatear(primerNumero) + " " +
        simbolos[operador] + " " +
        formatear(segundoNumero);

    let calculo;

    switch (operador) {

        case "+":

            calculo = primerNumero + segundoNumero;

            break;

        case "-":

            calculo = primerNumero - segundoNumero;

            break;

        case "*":

            calculo = primerNumero * segundoNumero;

            break;

        case "/":

            if (segundoNumero === 0) {

                valorActual = "Error";

                primerNumero = null;
                operador = null;
                esperandoSegundoNumero = true;

                operacion.textContent = expresionFinal;
                resultado.textContent = "Error";

                return;

            }

            calculo = primerNumero / segundoNumero;

            break;

    }

    valorActual = formatear(calculo);

    primerNumero = null;
    operador = null;

    esperandoSegundoNumero = true;

    operacion.textContent = expresionFinal;

    resultado.textContent = valorActual;

}

// Calcular porcentaje

function calcularPorcentaje() {

    if (valorActual === "Error") return;

    valorActual = formatear(
        parseFloat(valorActual) / 100
    );

    esperandoSegundoNumero = false;

    actualizarPantalla();

}

// Limpiar pantalla

function limpiar() {

    valorActual = "0";

    primerNumero = null;

    operador = null;

    esperandoSegundoNumero = false;

    actualizarPantalla();

}

// Borrar último dígito

function borrar() {

    if (esperandoSegundoNumero) return;

    valorActual = valorActual.length > 1
        ? valorActual.slice(0, -1)
        : "0";

    if (valorActual === "-") {

        valorActual = "0";

    }

    actualizarPantalla();

}

// Eventos de botones numéricos

document.querySelectorAll("[data-numero]").forEach(boton => {

    boton.addEventListener("click", () => {

        ingresarNumero(boton.dataset.numero);

    });

});

// Eventos de operadores

document.querySelectorAll("[data-operador]").forEach(boton => {

    boton.addEventListener("click", () => {

        seleccionarOperador(boton.dataset.operador);

    });

});

// Eventos de acciones

document.querySelectorAll("[data-accion]").forEach(boton => {

    boton.addEventListener("click", () => {

        const accion = boton.dataset.accion;

        switch (accion) {

            case "limpiar":

                limpiar();

                break;

            case "borrar":

                borrar();

                break;

            case "decimal":

                ingresarDecimal();

                break;

            case "porcentaje":

                calcularPorcentaje();

                break;

            case "calcular":

                calcular();

                break;

        }

    });

});

// Ingreso de datos mediante teclado

document.addEventListener("keydown", evento => {

    const tecla = evento.key;

    if (/^[0-9]$/.test(tecla)) {

        ingresarNumero(tecla);

    }

    else if (tecla === "." || tecla === ",") {

        ingresarDecimal();

    }

    else if (["+", "-", "*", "/"].includes(tecla)) {

        seleccionarOperador(tecla);

    }

    else if (tecla === "Enter" || tecla === "=") {

        evento.preventDefault();

        calcular();

    }

    else if (tecla === "Escape") {

        limpiar();

    }

    else if (tecla === "Backspace") {

        borrar();

    }

    else if (tecla === "%") {

        calcularPorcentaje();

    }

});

// Mostrar pantalla inicial

actualizarPantalla();