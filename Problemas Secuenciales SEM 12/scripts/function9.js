function calcular() {
    let minutos = document.getElementById("minutos").value;
    let costoMinuto = document.getElementById("costoMinuto").value;
    let total = minutos * costoMinuto;
    document.getElementById("result").innerHTML = "El costo de la llamada es: $" + total;
}