document.getElementById("aviso").showModal();

function manutencao(){
    window.alert('Funcionalidade ainda está em produção!')
}

function irPara(seletor) {
  const alvo = document.querySelector(seletor);

  if (!alvo) {
    console.warn(`irPara: nenhum elemento encontrado para "${seletor}"`);
    return;
  }

  alvo.scrollIntoView({ behavior: "smooth", block: "start" });
}


