const reveals = document.querySelectorAll(".reveal");

function revealOnScroll(){
  reveals.forEach((item)=>{
    const windowHeight = window.innerHeight;
    const elementTop = item.getBoundingClientRect().top;

    if(elementTop < windowHeight - 120){
      item.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

function calcularIMC(){
  const peso = document.getElementById("peso").value;
  const altura = document.getElementById("altura").value;
  const resultado = document.getElementById("resultado");

  if(peso === "" || altura === ""){
    resultado.innerText = "Preencha peso e altura.";
    return;
  }

  const imc = peso / (altura * altura);
  let mensagem = "";

  if(imc < 18.5){
    mensagem = "Abaixo do peso";
  }else if(imc < 25){
    mensagem = "Peso normal";
  }else if(imc < 30){
    mensagem = "Sobrepeso";
  }else{
    mensagem = "Obesidade";
  }

  resultado.innerText = `Seu IMC é ${imc.toFixed(1)} — ${mensagem}.`;
}