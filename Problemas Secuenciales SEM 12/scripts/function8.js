function calcular() {
    let distancia = document.getElementById("distancia").value;
    let velocidad = document.getElementById("velocidad").value;
    let tiempo = distancia / velocidad;
    document.getElementById("result").innerHTML = "El tiempo de viaje es: " + tiempo + " horas";
}