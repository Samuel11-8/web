// practica7.js - Estructura condicional if / else
var edadUsuario = parseInt(prompt("Dime tu edad(para poner una queja debes tener mas de 18 Años):"));

if (edadUsuario >= 18) {
    document.write("Acceso concedido: Eres mayor de edad.");
} else {
    window.location.href = "sesion7.html";
}