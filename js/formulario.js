function mostrarDatos(){

    var nombre = document.getElementById("nombre").value;
    var apellido = document.getElementById("apellido").value;
    var correo = document.getElementById("correo").value;
    var celular = document.getElementById("celular").value;
    var edad = document.getElementById("edad").value;

    document.getElementById("resultado").innerHTML =
    "Nombre: " + nombre + "<br>" +
    "Apellido: " + apellido + "<br>" +
    "Correo: " + correo + "<br>" +
    "Celular: " + celular + "<br>" +
    "Edad: " + edad;
}