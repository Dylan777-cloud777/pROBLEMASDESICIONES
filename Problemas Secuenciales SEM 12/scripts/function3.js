function calcular() {
    let anioNacimiento = document.getElementById("anioNacimiento").value;
    let anioActual = new Date().getFullYear();
    let edad = anioActual - anioNacimiento;
    document.getElementById("result").innerHTML ="La edad de la persona es: " + edad + " años";
 }