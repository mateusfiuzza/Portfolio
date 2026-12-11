// Aviso de funcionalidade em manutenção
function manutencao(){
  window.alert('Funcionalidade ainda está em produção!')
}

// Anúncio 
if(!localStorage.getItem('jaVisitou')){
  const aviso = document.getElementById("aviso");
  const botao = document.getElementById("aviso-botao");
  let restante = 10; // segundos até liberar o botão

  aviso.showModal();
  botao.disabled = true;
  botao.textContent = restante;
  botao.style.cursor = "not-allowed"
  botao.style.filter = "brightness(70%)"
    
  // Se fecharem antes da hora (ex: tecla ESC), abre de novo
  aviso.addEventListener("close", () => {
    if (restante > 0) aviso.showModal();
  });

  // Contador anuncio
  const relogio = setInterval(() => {
    restante--;
    if (restante > 0) {
      botao.textContent = restante;
    } else {
      clearInterval(relogio);
      botao.disabled = false;
      botao.textContent = "Close";
      botao.style.cursor = "pointer"
      botao.style.filter = "brightness(100%)"
    }
  }, 1000);
}

// Scroll para tag/#id/.classe
function irPara(seletor) {
  const alvo = document.querySelector(seletor)
  if (!alvo) {
    console.warn(`irPara: nenhum elemento encontrado para "${seletor}"`)
    return
  }
  alvo.scrollIntoView({ behavior: "smooth", block: "start" })
}


