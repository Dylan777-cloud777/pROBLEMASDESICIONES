function calcular() {
    let metros = document.getElementById("metros").value;
    let costoMetro = 150;
    let total = metros * costoMetro;
    document.getElementById("result").innerHTML = "El presupuesto total es: $" + total;
}