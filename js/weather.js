function mostrarClima(){
    document.getElementById("modalClima").style.display = "block";
}

function cerrarClima(){
    document.getElementById("modalClima").style.display = "none";
}

async function obtenerClima(){

    var ciudad = document.getElementById("ciudad").value;

    if(ciudad.trim() === ""){
        document.getElementById("resultado").innerHTML = "⚠️ Ingresa una ciudad";
        return;
    }

    var apiKey = "a6c5e284b263f17abe4854b6d42f6277";
    var url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric`;

    try{
        var respuesta = await fetch(url);

        if(!respuesta.ok){
            throw new Error("Ciudad no encontrada");
        }

        var datos = await respuesta.json();

        document.getElementById("resultado").innerHTML =
        `🌤️ El clima en ${ciudad} es ${datos.weather[0].description} con ${datos.main.temp}°C`;

    } catch(error){
        document.getElementById("resultado").innerHTML =
        "❌ " + error.message;
    }
}