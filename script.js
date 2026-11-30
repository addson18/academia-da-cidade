// ===== Back4App: cole aqui as chaves do seu app (App Settings > Security & Keys) =====
const B4A_APP_ID = "";
const B4A_REST_KEY = ""; // use somente a REST API Key, NUNCA a Master Key
const B4A_URL = "https://parseapi.back4app.com/classes/Pergunta";

// ===== Dados =====
// [nome, bairro, endereço]  (endereço vazio = não confirmado nas fontes)
const academiaRecife = [
  ["Água Fria","Água Fria","Av. Beberibe, Praça Academia Recife"],
  ["Alto José Bonifácio","Alto José Bonifácio",""],
  ["Barro","Barro","Rua Padre Diogo Rodrigues"],
  ["Bidu Krause","",""],
  ["Boa Viagem","Boa Viagem","Av. Boa Viagem, Segundo Jardim"],
  ["Bola na Rede","",""],
  ["Casa Amarela","Casa Amarela","Rua Marino de Melo Berenguer, 5673 (o edital de 2019 citava a Av. Norte: confirme)"],
  ["Coque","Ilha Joana Bezerra","Rua Água Doce, Praça de Joana Bezerra"],
  ["Cross Recife (Macaxeira)","Macaxeira",""],
  ["Dois Unidos","Dois Unidos",""],
  ["Engenho do Meio","Engenho do Meio","Rua Manuel Alves Deusdará, Praça Dr. Arnaldo Assunção"],
  ["Guabiraba","Guabiraba","Rua das Flores, 2702 (edital de 2019)"],
  ["Hipódromo","Hipódromo","Rua Ascenso Ferreira, Praça do Hipódromo"],
  ["Ibura","Cohab","Av. Pernambuco, Praça Maria Sampaio Lucena"],
  ["Ipsep","Ipsep","Av. Presidente Kennedy, Praça Robert Kennedy"],
  ["Iputinga","Iputinga",""],
  ["Parque da Jaqueira","Jaqueira","Av. Rui Barbosa, Parque da Jaqueira"],
  ["Jardim São Paulo","Jardim São Paulo",""],
  ["Lagoa do Araçá","Imbiribeira","Rua Nova Verona"],
  ["Parque da Macaxeira","Macaxeira","Av. Norte Miguel Arraes de Alencar, Parque da Macaxeira"],
  ["Mustardinha","Mustardinha","Rua Neto Campelo Júnior, Praça do ABC"],
  ["Parque Caiara","",""],
  ["San Martin","San Martin",""],
  ["Parque Santana","Santana","Rua Astério Rufino Alves, Parque Santana"],
  ["Santo Amaro","Santo Amaro","Av. Governador Agamenon Magalhães"],
  ["Torre","Torre","Rua José de Holanda, Praça da Torre"],
  ["UFPE","Cidade Universitária","Campus da UFPE"],
  ["UR-7 Várzea","Várzea",""],
  ["Várzea","Várzea","Rua Afonso Ferreira Maia, Praça da Várzea"],
  ["Santos Dumont","Boa Viagem","Rua Almirante Nelson Fernandes, Centro Esportivo Santos Dumont"]
];
const academiaCidade = [
  ["Ilha do Joaneiro","Torreão / Campo Grande","Av. Governador Agamenon Magalhães"],
  ["Alto do Capitão","Dois Unidos","2ª Travessa Tupiracaba"],
  ["Hipódromo","Hipódromo","Rua Gaspar Regueira"],
  ["Ilha do Leite","Ilha do Leite","Praça Miguel de Cervantes"],
  ["Coque","Ilha Joana Bezerra","Av. Martin Luther King"],
  ["Santo Amaro","Santo Amaro","Av. Governador Agamenon Magalhães"],
  ["Sítio da Trindade","Casa Amarela","Estrada do Arraial"],
  ["Morro da Conceição","Morro da Conceição","Estrada do Morro da Conceição"],
  ["Jaqueira","Jaqueira","Rua do Futuro"],
  ["Praça da Av. do Forte","Cordeiro / Torrões","Rua Jornalista José Mariano Melo"],
  ["Engenho do Meio","Engenho do Meio","Rua Antônio Borges Uchoa"],
  ["Várzea / Praça do Poeta","Caxangá","Av. Caxangá"],
  ["Praça de Jardim São Paulo","Jardim São Paulo","Rua Professor Nelson Castro e Silva"],
  ["Praia de Boa Viagem","Boa Viagem","Av. Boa Viagem, 2º Jardim"],
  ["Ibura","Ibura","Rua Antônio Perrelli, UR-1"],
  ["13 de Maio","Boa Vista","Rua do Hospício, Parque 13 de Maio"],
  ["Praça do Salgueiro","Iputinga","Rua Comendador Álvares de Carvalho"],
  ["Chié","Campo Grande","Av. Governador Agamenon Magalhães"],
  ["Jordão Baixo","Jordão","Rua Alberto Lundgren"],
  ["Um Por Todos","Vasco da Gama","Rua Vasco da Gama"],
  ["Roda de Fogo","Torrões","Av. Professor Artur Coutinho"],
  ["ABC","Mustardinha","Ponte Manoel Gonçalves da Luz"],
  ["Parque Santana","Santana","Rua Santana"],
  ["CSU Afrânio Godoy","Beberibe","Av. Aníbal Benévolo, 1536"],
  ["Chão de Estrelas","Campina do Barreto","Rua Marcílio Dias"],
  ["Jovem Cap","Cajueiro","Rua Sudeste"],
  ["Vila dos Milagres","Barro","Rua Cantora Dalva de Oliveira"],
  ["UR-5","Cohab","Rua Capitão Vicente Curado"],
  ["Praça do Mangue","Afogados","Praça do Mangue"]
];
// [nome, grupo, quantidade, para que serve]
const equipamentos = [
  ["Supino reto","Peito e ombros",1,"Peitoral, ombros e tríceps."],
  ["Supino 30 graus","Peito e ombros",1,"Parte superior do peitoral."],
  ["Máquina de peito","Peito e ombros",1,"Peitoral com movimento guiado."],
  ["Suporte para desenvolvimento","Peito e ombros",1,"Exercícios de ombros."],
  ["Aparelho de barra e alongamento","Costas",1,"Barra fixa e alongamentos."],
  ["Pulley","Costas",1,"Puxadas para as costas."],
  ["Remada sentada unilateral","Costas",1,"Costas, um lado de cada vez."],
  ["Paralela","Braços",1,"Tríceps, peito e sustentação."],
  ["Hack de rosca","Braços",1,"Flexão de braços (bíceps)."],
  ["Rosca apoiada","Braços",1,"Bíceps com apoio."],
  ["Cadeira extensora","Pernas",1,"Parte da frente da coxa."],
  ["Mesa flexora","Pernas",1,"Parte de trás da coxa."],
  ["Suporte para agachamento","Pernas",1,"Agachamentos com barra."],
  ["Leg press","Pernas",1,"Coxas e glúteos."],
  ["Panturrilha sentada","Pernas",1,"Panturrilhas."],
  ["Aparelho para abdominal","Abdômen",1,"Músculos do abdômen."],
  ["Banco reto","Bancos e suportes",1,"Apoio para exercícios deitado ou sentado."],
  ["Banco 30 graus","Bancos e suportes",1,"Apoio inclinado."],
  ["Banco 80 graus","Bancos e suportes",1,"Apoio quase vertical."],
  ["Estante para halteres e anilhas","Bancos e suportes",2,"Organização dos pesos."],
  ["Porta-anilhas","Bancos e suportes",1,"Guarda as anilhas."],
  ["Barra olímpica grande","Pesos e acessórios",3,"Exercícios com anilhas."],
  ["Barra olímpica pequena","Pesos e acessórios",2,"Exercícios com anilhas."],
  ["Halteres de 2 a 20 kg","Pesos e acessórios","1 jogo","Treino de força."],
  ["Halteres bola de 1 a 6 kg","Pesos e acessórios","5 conjuntos","Cargas leves."],
  ["Anilhas de ferro","Pesos e acessórios","400 kg","Carga das barras e aparelhos."],
  ["Caneleiras de 1 a 4 kg","Pesos e acessórios","5 conjuntos","Exercícios de pernas."],
  ["Colchonetes","Pesos e acessórios",20,"Solo e alongamento."]
];
const perguntasFrequentes = [
  ["É de graça?","Sim. Os dois programas são públicos e gratuitos."],
  ["Preciso morar no Recife?","Sim, o serviço oficial pede residência no Recife."],
  ["Qual a diferença entre os dois programas?","A Academia Recife oferece musculação em aparelhos ao ar livre. A Academia da Cidade foca em atividades coletivas e orientação de saúde."],
  ["Posso treinar no sábado?","Na Academia Recife, das 6h às 10h."],
  ["Preciso agendar?","Na Academia Recife, sim, pelo Conecta Recife. Na Academia da Cidade, procure o professor do polo para a avaliação."],
  ["O que levar?","Documento, tênis, roupa leve e água em garrafa de plástico."]
];

// ===== Utilidades =====
const $ = id => document.getElementById(id);
const semAcento = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function criar(tag, texto, classe){
  const el = document.createElement(tag);
  if (texto !== undefined) el.textContent = texto;
  if (classe) el.className = classe;
  return el;
}

// ===== Academias =====
const todas = [
  ...academiaRecife.map(a => ({tipo:"AR", nome:a[0], bairro:a[1], end:a[2]})),
  ...academiaCidade.map(a => ({tipo:"AC", nome:a[0], bairro:a[1], end:a[2]}))
];
const nomePrograma = {AR:"Academia Recife", AC:"Academia da Cidade"};
function mostrarAcademias(){
  const termo = semAcento($("busca").value.trim());
  const prog = $("programa").value;
  const lista = todas.filter(a => (!prog || a.tipo === prog) &&
    semAcento(`${a.nome} ${a.bairro} ${a.end}`).includes(termo));
  $("contador").textContent = lista.length ? `${lista.length} local(is) encontrado(s)` : "Nenhum local encontrado. Tente outro bairro.";
  $("listaAcademias").replaceChildren(...lista.map(a => {
    const c = criar("article", undefined, "cartao");
    const link = criar("a","Ver no mapa");
    link.href = "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(a.end ? `${a.end.split(" (")[0]}, ${a.bairro}, Recife PE` : `${nomePrograma[a.tipo]} ${a.nome}, Recife PE`);
    link.target = "_blank"; link.rel = "noopener";
    c.append(criar("span", nomePrograma[a.tipo], "etiqueta"), criar("h3", a.nome));
    if (a.bairro) c.append(criar("p", "Bairro: " + a.bairro));
    c.append(criar("p", a.end || "Endereço a confirmar no Conecta Recife"), link);
    return c;
  }));
}

// ===== Equipamentos =====
function mostrarEquipamentos(){
  const g = $("grupo").value;
  $("listaEquipamentos").replaceChildren(...equipamentos.filter(e => !g || e[1] === g).map(e => {
    const c = criar("article", undefined, "cartao");
    c.append(criar("span", e[1], "etiqueta"), criar("h3", e[0]), criar("p", e[3]), criar("small", "Quantidade: " + e[2]));
    return c;
  }));
}

// ===== Aberto agora (horário do Recife; não considera feriados) =====
function atualizarStatus(){
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Recife",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"})
    .formatToParts(new Date()).map(x => [x.type, x.value]));
  const min = Number(p.hour)*60 + Number(p.minute);
  const entre = (a,b) => min >= a*60 && min < b*60;
  const util = !["Sat","Sun"].includes(p.weekday);
  const ar = util ? entre(5.5,9.5) || entre(17,21) : p.weekday === "Sat" && entre(6,10);
  const ac = util && (entre(5.5,11.5) || entre(14,20));
  const txt = v => v ? "🟢 no horário de funcionamento" : "🔴 fora do horário";
  $("statusAgora").replaceChildren(criar("div","Academia Recife: " + txt(ar)), criar("div","Academia da Cidade: " + txt(ac)));
}

// ===== Perguntas (Back4App ou, sem chaves, apenas neste navegador) =====
const online = Boolean(B4A_APP_ID && B4A_REST_KEY);
const cabecalhos = {"X-Parse-Application-Id":B4A_APP_ID,"X-Parse-REST-API-Key":B4A_REST_KEY,"Content-Type":"application/json"};
let memoria = [];
function lerLocal(){
  try { return JSON.parse(localStorage.getItem("perguntas")) || memoria; } catch { return memoria; }
}
async function buscarPerguntas(){
  if (!online) return lerLocal();
  const r = await fetch(B4A_URL + "?order=-createdAt&limit=30", {headers:cabecalhos});
  if (!r.ok) throw new Error(r.status);
  return (await r.json()).results;
}
async function salvarPergunta(item){
  if (!online){
    memoria = [item, ...lerLocal()].slice(0,30);
    try { localStorage.setItem("perguntas", JSON.stringify(memoria)); } catch {}
    return;
  }
  const r = await fetch(B4A_URL, {method:"POST", headers:cabecalhos, body:JSON.stringify(item)});
  if (!r.ok) throw new Error(r.status);
}
async function mostrarPerguntas(){
  try {
    const lista = await buscarPerguntas();
    $("listaPerguntas").replaceChildren(...(lista.length ? lista.map(q => {
      const li = criar("li");
      li.append(criar("strong", q.nome + ": "), criar("span", q.texto));
      if (q.resposta) li.append(criar("p", "Resposta: " + q.resposta));
      return li;
    }) : [criar("li","Nenhuma pergunta ainda.")]));
  } catch {
    $("listaPerguntas").replaceChildren(criar("li","Não foi possível carregar as perguntas."));
  }
}

// ===== Início =====
$("totalAR").textContent = academiaRecife.length;
$("totalAC").textContent = academiaCidade.length;
[...new Set(equipamentos.map(e => e[1]))].forEach(g => $("grupo").append(new Option(g,g)));
perguntasFrequentes.forEach(([p,r]) => {
  const d = criar("details"); d.append(criar("summary",p), criar("p",r)); $("faq").append(d);
});
$("modo").textContent = online ? "Perguntas salvas no Back4App." : "Modo demonstração: as perguntas ficam só neste navegador.";
$("busca").addEventListener("input", mostrarAcademias);
$("programa").addEventListener("change", mostrarAcademias);
$("grupo").addEventListener("change", mostrarEquipamentos);
$("btnMenu").addEventListener("click", () => $("btnMenu").setAttribute("aria-expanded", $("menu").classList.toggle("aberto")));
$("menu").addEventListener("click", () => { $("menu").classList.remove("aberto"); $("btnMenu").setAttribute("aria-expanded", false); });
$("formPergunta").addEventListener("submit", async ev => {
  ev.preventDefault();
  const item = {nome:$("nome").value.trim(), texto:$("texto").value.trim()};
  if (!item.nome || !item.texto) { $("retorno").textContent = "Preencha os dois campos."; return; }
  const botao = ev.target.querySelector("button");
  botao.disabled = true;
  try {
    await salvarPergunta(item);
    ev.target.reset();
    $("retorno").textContent = "Pergunta enviada!";
    await mostrarPerguntas();
  } catch {
    $("retorno").textContent = "Erro ao enviar. Verifique a conexão e as chaves.";
  }
  botao.disabled = false;
});
mostrarAcademias(); mostrarEquipamentos(); mostrarPerguntas(); atualizarStatus();
setInterval(atualizarStatus, 60000);
