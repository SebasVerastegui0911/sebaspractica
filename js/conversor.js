function convertir(){

    var numero =
    document.getElementById("numero").value;

    var origen =
    parseInt(document.getElementById("origen").value);

    var destino =
    parseInt(document.getElementById("destino").value);

    var decimal =
    parseInt(numero, origen);

    var resultado =
    decimal.toString(destino).toUpperCase();

    document.getElementById("resultado").innerHTML =
    "Resultado: " + resultado;

}