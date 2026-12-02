const buscar = (id) => document.getElementById(id);
const titulo = buscar("titulo-caso");
const lista = buscar("lista");
const retorno = buscar("retorno");
const avancar = buscar("avancar");
const confiavel = buscar("confiavel");
const suspeita = buscar("suspeita");
const areaPista = buscar("area-pista");
const botaoPista = buscar("botao-pista");
const pista = buscar("pista");

let casoAtual = 0;
let acertos = 0;
let escolhas = [];

function mostrarCaso() {
  const caso = casos[casoAtual];
  buscar("progresso").textContent = `Caso ${casoAtual + 1} de ${casos.length}`;
  titulo.textContent = caso.titulo;
  buscar("canal").textContent = caso.canal;
  buscar("remetente").textContent = caso.remetente;
  buscar("texto").textContent = caso.texto;
  pista.textContent = caso.pista;
  pista.hidden = true;
  botaoPista.textContent = "Ver pista";
  botaoPista.setAttribute("aria-expanded", "false");
  areaPista.hidden = false;
  retorno.replaceChildren();
  retorno.removeAttribute("data-tipo");
  avancar.hidden = true;
  for (const botao of [confiavel, suspeita]) {
    botao.disabled = false;
    botao.classList.remove("selecionado");
  }

  lista.replaceChildren();
  for (const [indice, item] of casos.entries()) {
    const linha = document.createElement("li");
    const numero = document.createElement("span");
    numero.textContent = String(indice + 1).padStart(2, "0");
    numero.setAttribute("aria-hidden", "true");
    const rotulo = document.createElement("span");
    rotulo.textContent = item.titulo;
    if (indice === casoAtual) linha.setAttribute("aria-current", "step");
    linha.append(numero, rotulo);
    lista.append(linha);
  }
}

function responder(escolha, botao) {
  if (escolhas.length > casoAtual) return;

  const caso = casos[casoAtual];
  const acertou = escolha === caso.suspeita;
  escolhas.push(escolha);
  if (acertou) acertos++;
  buscar("placar").textContent = `${acertos} ${acertos === 1 ? "acerto" : "acertos"}`;

  const veredito = caso.suspeita ? "Suspeita" : "Confiável";
  const status = document.createElement("strong");
  status.textContent = acertou ? `Você acertou! · ${veredito}` : `Veredito correto · ${veredito}`;
  const detalhe = document.createElement("p");
  detalhe.textContent = caso.explicacao;
  retorno.dataset.tipo = acertou ? "acerto" : "erro";
  retorno.replaceChildren(status, detalhe);
  botao.classList.add("selecionado");
  avancar.textContent = casoAtual + 1 === casos.length ? "Ver relatório →" : "Próximo caso →";
  avancar.hidden = false;
  avancar.focus();
  areaPista.hidden = true;
  confiavel.disabled = true;
  suspeita.disabled = true;
}

function mostrarRelatorio() {
  buscar("estacao").hidden = true;
  buscar("resultado").hidden = false;
  buscar("nota").textContent = `${acertos} de ${casos.length} casos resolvidos corretamente.`;
  const resumo = buscar("resumo");
  resumo.replaceChildren();
  for (const [indice, caso] of casos.entries()) {
    const acertou = escolhas[indice] === caso.suspeita;
    const linha = document.createElement("li");
    const status = document.createElement("strong");
    status.textContent = acertou ? "Acertou" : "Errou";
    status.className = acertou ? "positivo" : "revisar";
    const detalhe = document.createElement("span");
    detalhe.textContent = `${caso.titulo} · ${caso.suspeita ? "Suspeita" : "Confiável"}`;
    linha.append(status, detalhe);
    resumo.append(linha);
  }
  buscar("titulo-resultado").focus();
}

botaoPista.addEventListener("click", () => {
  const abrir = pista.hidden;
  pista.hidden = !abrir;
  botaoPista.textContent = abrir ? "Ocultar pista" : "Ver pista";
  botaoPista.setAttribute("aria-expanded", String(abrir));
});

confiavel.addEventListener("click", () => responder(false, confiavel));
suspeita.addEventListener("click", () => responder(true, suspeita));

avancar.addEventListener("click", () => {
  casoAtual++;
  if (casoAtual === casos.length) {
    mostrarRelatorio();
    return;
  }

  mostrarCaso();
  titulo.focus();
});

buscar("reiniciar").addEventListener("click", () => {
  casoAtual = 0;
  acertos = 0;
  escolhas = [];
  buscar("placar").textContent = "0 acertos";
  buscar("resultado").hidden = true;
  buscar("estacao").hidden = false;
  mostrarCaso();
  titulo.focus();
});

mostrarCaso();
