function calcular() {
    let kilometros = document.getElementById("kilometros").value;
    let costoKilometro = document.getElementById("costoKilometro").value;
    let total = kilometros * costoKilometro
    document.getElementById("result").innerHTML = "El costo del boleto es: $" + total;
}