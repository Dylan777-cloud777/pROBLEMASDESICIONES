function calcular() {
    let ladoA = parseFloat(document.getElementById("ladoA").value);
    let ladoB = parseFloat(document.getElementById("ladoB").value);
    let hipotenusa = Math.sqrt((ladoA * ladoA) + (ladoB * ladoB));
    document.getElementById("result").innerHTML = "La hipotenusa es: " + hipotenusa;
}