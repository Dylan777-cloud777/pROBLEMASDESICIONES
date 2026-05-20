function calcular() {
    let horas = document.getElementById("horas").value;
    let costoHora = 20;
    let horasCompletas = Math.ceil(horas);
    let total = horasCompletas * costoHora;
    document.getElementById("result").innerHTML ="El cobro total es: $" + total;
}