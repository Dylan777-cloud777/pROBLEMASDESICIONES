function calcular(){
   let Base= parceFloat(document.getElementById("PesosMexicanos").value);
   let Altura= parceFloat(document.getElementById("Dolar").value);
   const result=PesosMexicanos/Dolar
   document.getElementById("result").textContent="Los dolares som:"+ result
}