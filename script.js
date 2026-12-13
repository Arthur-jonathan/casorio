// ==========================================
// 1. CONFIGURAÇÕES PRINCIPAIS
// ==========================================
const CONFIG = {
  dataCasamento: "2027-05-29T11:11:00",
  whatsappNoivos: "5511993821178",
  appsScriptUrl: "https://script.google.com/macros/s/AKfycbz40TiVzsPuh9MdRSsdm8Lpo5PH0E7bU9eGmqw357U05e41oEMh4idwa9QE5QhV5BFhIg/exec"
};

// ==========================================
// 2. ANIMAÇÃO DE ABERTURA DO ENVELOPE (A&A)
// ==========================================
const envelopeWrapper = document.getElementById("envelope-wrapper");
const telaEnvelope = document.getElementById("tela-envelope");

function abrirConvite() {
  if (envelopeWrapper.classList.contains("aberto")) return;
  envelopeWrapper.classList.add("aberto");

  setTimeout(() => {
    telaEnvelope.classList.add("oculto");
    document.body.classList.remove("bloqueado");
  }, 1450);
}

envelopeWrapper.addEventListener("click", abrirConvite);
envelopeWrapper.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") abrirConvite();
});

// ==========================================
// 3. LISTA DE PRESENTES (CASA + LUA DE MEL)
// ==========================================
const presentes = [
  {
    id: "casa-1",
    categoria: "casa",
    unico: true,
    titulo: "Jogo de Panelas Antiaderente",
    descricao: "Para estrearmos nossa cozinha preparando as primeiras receitas juntos.",
    valor: "R$ 240,00",
    imagem: "img/presentes/panelas.jpg",
    pix: "00020126500014br.gov.bcb.pix0128arthur.lima.270887@gmail.com5204000053039865406240.005802BR5924Arthur",
    linkLoja: "https://www.magazineluiza.com.br/conjunto-de-panelas-10-pecas-aluminio-antiaderente-cappucciono-com-utensilios-e-tampa-firenze/p/ge8g16cfg4/ud/cjpn/?&utm_source=google&utm_medium=cpc&utm_campaign=google_eco_apl_pro_app_none_none_none_none-geral-catalogoapp&utm_term=76792&utm_content=catalogoapp_con_amp_catalogogoogle_cat_tod_none&partner_id=76792&seller_id=essenzadichef&utm_source=google&utm_medium=cpc&utm_term=84441&utm_campaign=google_eco_per_ven_pla_uti_apo_3p_cm-dec-ud-0326&utm_content=&partner_id=84441&gclsrc=aw.ds&gad_source=1&gad_campaignid=23604898930&gbraid=0AAAAAD4zZmTb9gCMTVMxOOOi3-T7opMim&gclid=CjwKCAiA_vPYBhA4EiwAiexW8sJvk39g-lAtoCpk5pw0_7RUKQCG6QvmSLViKDqwNzpkyRVxSHvc5hoClIwQAvD_BwE"
  },
{
    id: "casa-4",
    categoria: "casa",
    unico: true,
    titulo: "Jogo de Panelas Antiaderente",
    descricao: "Para estrearmos nossa cozinha preparando as primeiras receitas juntos.",
    valor: "R$ 240,00",
    imagem: "img/presentes/panelas.jpg",
    pix: "00020126500014br.gov.bcb.pix0128arthur.lima.270887@gmail.com5204000053039865406240.005802BR5924Arthur",
    linkLoja: "https://www.magazineluiza.com.br/conjunto-de-panelas-10-pecas-aluminio-antiaderente-cappucciono-com-utensilios-e-tampa-firenze/p/ge8g16cfg4/ud/cjpn/?&utm_source=google&utm_medium=cpc&utm_campaign=google_eco_apl_pro_app_none_none_none_none-geral-catalogoapp&utm_term=76792&utm_content=catalogoapp_con_amp_catalogogoogle_cat_tod_none&partner_id=76792&seller_id=essenzadichef&utm_source=google&utm_medium=cpc&utm_term=84441&utm_campaign=google_eco_per_ven_pla_uti_apo_3p_cm-dec-ud-0326&utm_content=&partner_id=84441&gclsrc=aw.ds&gad_source=1&gad_campaignid=23604898930&gbraid=0AAAAAD4zZmTb9gCMTVMxOOOi3-T7opMim&gclid=CjwKCAiA_vPYBhA4EiwAiexW8sJvk39g-lAtoCpk5pw0_7RUKQCG6QvmSLViKDqwNzpkyRVxSHvc5hoClIwQAvD_BwE"
  },
  {
    id: "casa-2",
    categoria: "casa",
    unico: true,
    titulo: "Jogo de Potes de Plástico Herméticos Electrolux - 12 Peças",
    descricao: "O salvador oficial dos dias corridos de trabalho e faculdade.",
    valor: "R$ 480,00",
    imagem: "img/presentes/poteshermeticos.jpg",
    pix: "00020126500014br.gov.bcb.pix0128arthur.lima.270887@gmail.com5204000053039865406480.005802BR5924Arthur Jonathan da Silva6009Sao Paulo62240520daqr193227823628469163045005",
    linkLoja: "https://www.magazineluiza.com.br/jogo-de-potes-de-plastico-hermeticos-electrolux-com-tampa-a23122901-12-pecas/p/234782800/ud/poud/?&seller_id=magazineluiza&utm_source=google&utm_medium=cpc&utm_term=87597&utm_campaign=google_eco_per_ven_pla_curva_a_apo_1p_ud_pva&utm_content=&partner_id=87597&gclsrc=aw.ds&gad_source=1&gad_campaignid=24298023506&gbraid=0AAAAAD4zZmTN6GjehBTJA3mG4j4FtfeIN&gclid=CjwKCAiA_vPYBhA4EiwAiexW8oTyFjjzRIABWXUeEY5Q8d5ge_Ynr7zoq7lHKvjy4_wLUD38OMeTzBoCoEoQAvD_BwE"
  },
  {
    id: "casa-3",
    categoria: "casa",
    unico: true,
    titulo: "Jogo de Cama Casal Algodão",
    descricao: "Conforto garantido para nossa casa nova.",
    valor: "R$ 160,00",
    imagem: "img/presentes/jogo-cama.jpg",
    pix: "00020126500014br.gov.bcb.pix0128arthur.lima.270887@gmail.com5204000053039865406160.005802BR5924Arthur Jonathan da Silva6009Sao Paulo62240520daqr19322782362606806304E138",
    linkLoja: "https://produto.mercadolivre.com.br/MLB-5649406752-jogo-de-cama-casal-04-pecas-400-fios-com-elastico-aveludado-_JM?matt_tool=40566012&matt_word=&matt_source=google&matt_campaign_id=23440873650&matt_ad_group_id=197094179491&matt_match_type=&matt_network=g&matt_device=c&matt_creative=792396422578&matt_keyword=&matt_ad_position=&matt_ad_type=pla&matt_merchant_id=5655047097&matt_product_id=MLB5649406752&matt_product_partition_id=2496198568048&matt_target_id=pla-2496198568048&cq_src=google_ads&cq_cmp=23440873650&cq_net=g&cq_plt=gp&cq_med=pla&gad_source=1&gad_campaignid=23440873650&gbraid=0AAAAAD93qcByWFNuPA6_cEglvAw4kKVf4&gclid=CjwKCAiA_vPYBhA4EiwAiexW8ifTE0U5QS3TZqcRiITA605TR4JwANWuFP5fG8gQ0L6OJyfQfLJnXxoCdpEQAvD_BwE"
  },
  {
    id: "viagem-1",
    categoria: "viagem",
    unico: false,
    titulo: "Café da Manhã Reforçado",
    descricao: "Pão de queijo, café quentinho e vista para as montanhas.",
    valor: "R$ 50,00",
    imagem: "img/presentes/cafe-manha.jpg",
    pix: "00020126500014br.gov.bcb.pix0128arthur.lima.270887@gmail.com520400005303986540550.005802BR5924Arthur Jonathan da Silva6009Sao Paulo62240520daqr193227823623296663041052"
  },
  {
    id: "viagem-2",
    categoria: "viagem",
    unico: false,
    titulo: "Tanque Cheio para a Estrada",
    descricao: "Ajude os noivos a pegarem a estrada sem olhar o ponteiro.",
    valor: "R$ 100,00",
    imagem: "img/presentes/tanque-cheio.jpg",
    pix: "00020126500014br.gov.bcb.pix0128arthur.lima.270887@gmail.com5204000053039865406100.005802BR5924Arthur Jonathan da Silva6009Sao Paulo62240520daqr193227823620255363042807"
  },
  {
    id: "viagem-3",
    categoria: "viagem",
    unico: false,
    titulo: "Jantar Romântico a Dois",
    descricao: "Uma noite especial para comemorar o primeiro dia de casados.",
    valor: "R$ 150,00",
    imagem: "img/presentes/jantar.jpg",
    pix: "00020126500014br.gov.bcb.pix0128arthur.lima.270887@gmail.com5204000053039865406150.005802BR5924Arthur Jonathan da Silva6009Sao Paulo62240520daqr193227823614398963044E71"
  },
  {
    id: "viagem-4",
    categoria: "viagem",
    unico: false,
    titulo: "Uma Diária no Chalé",
    descricao: "Descanso merecido depois de toda a correria dos preparativos.",
    valor: "R$ 300,00",
    imagem: "img/presentes/diaria-chale.jpg",
    pix: "00020126500014br.gov.bcb.pix0128arthur.lima.270887@gmail.com5204000053039865406300.005802BR5924Arthur Jonathan da Silva6009Sao Paulo62240520daqr19322782361749196304A0D2"
  }
];

let itensEscolhidos = new Set();
let filtroAtual = "todos";
let itemSelecionado = null;
let familiaAtual = null;

// ==========================================
// 4. CONTAGEM REGRESSIVA (29 DE MAIO DE 2027)
// ==========================================
function atualizarContador() {
  const destino = new Date(CONFIG.dataCasamento).getTime();
  const agora = Date.now();
  const diferenca = destino - agora;

  if (diferenca <= 0) return;

  const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diferenca / (1000 * 60)) % 60);
  const segundos = Math.floor((diferenca / 1000) % 60);

  document.getElementById("dias").textContent = String(dias).padStart(2, "0");
  document.getElementById("horas").textContent = String(horas).padStart(2, "0");
  document.getElementById("minutos").textContent = String(minutos).padStart(2, "0");
  document.getElementById("segundos").textContent = String(segundos).padStart(2, "0");
}
setInterval(atualizarContador, 1000);
atualizarContador();

// ==========================================
// 5. BUSCA E CONFIRMAÇÃO POR FAMÍLIA (GOOGLE PLANILHAS)
// ==========================================
function selecionarFamilia(familia) {
  familiaAtual = familia;
  document.getElementById("sugestoes-familias").innerHTML = "";
  document.getElementById("rsvp-feedback").textContent = "";

  const painel = document.getElementById("form-rsvp");
  const titulo = document.getElementById("titulo-familia");
  const listaMembros = document.getElementById("lista-membros-familia");
  const statusSalvo = familia.statusMembros || {};

  titulo.textContent = familia.nomeFamilia;
  listaMembros.innerHTML = "";

  // Checkboxes dos integrantes oficiais da família
  familia.membros.forEach((membro, index) => {
    const label = document.createElement("label");
    label.className = "item-membro";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "membro";
    checkbox.value = membro;
    checkbox.id = `membro-${index}`;
    checkbox.checked = statusSalvo[membro] !== "NÃO VAI";

    const span = document.createElement("span");
    span.textContent = membro;

    label.appendChild(checkbox);
    label.appendChild(span);
    listaMembros.appendChild(label);
  });

  // Opção extra: avisar que está faltando alguém
  const labelFalta = document.createElement("label");
  labelFalta.className = "item-membro item-falta-alguem";

  const checkFalta = document.createElement("input");
  checkFalta.type = "checkbox";
  checkFalta.id = "check-falta-alguem";

  const spanFalta = document.createElement("span");
  spanFalta.textContent = "Está faltando alguém da minha família";

  labelFalta.appendChild(checkFalta);
  labelFalta.appendChild(spanFalta);
  listaMembros.appendChild(labelFalta);

  // Campo que só aparece quando a checkbox acima é marcada
  const boxSugestao = document.createElement("div");
  boxSugestao.id = "box-sugestao-faltante";
  boxSugestao.className = "box-sugestao-faltante";
  boxSugestao.style.display = "none";
  boxSugestao.innerHTML = `
    <label for="input-sugestao-faltante">Quem está faltando? (Nome e parentesco)</label>
    <input
      type="text"
      id="input-sugestao-faltante"
      placeholder="Ex.: Maria (filha) ou João (acompanhante)"
      maxlength="180"
    />
    <small>O aviso será enviado aos noivos para conferência e atualização da lista.</small>
  `;
  listaMembros.appendChild(boxSugestao);

  checkFalta.addEventListener("change", () => {
    const input = document.getElementById("input-sugestao-faltante");
    boxSugestao.style.display = checkFalta.checked ? "block" : "none";
    if (checkFalta.checked) {
      input.focus();
    } else {
      input.value = "";
    }
  });

  painel.style.display = "block";
}

async function buscarFamilia() {
  const termo = document.getElementById("busca-convidado").value.trim();
  const sugestoesDiv = document.getElementById("sugestoes-familias");
  const painel = document.getElementById("form-rsvp");
  const feedback = document.getElementById("rsvp-feedback");
  const btnBuscar = document.getElementById("btn-buscar-familia");

  sugestoesDiv.innerHTML = "";
  painel.style.display = "none";
  familiaAtual = null;
  feedback.textContent = "";

  if (termo.length < 3) {
    feedback.textContent = "Digite pelo menos 3 letras do seu nome.";
    return;
  }

  btnBuscar.disabled = true;
  feedback.textContent = "Buscando seu nome na lista...";

  try {
    const resposta = await fetch(
      `${CONFIG.appsScriptUrl}?acao=buscar_familia&termo=${encodeURIComponent(termo)}`
    );
    const dados = await resposta.json();

    if (!dados.ok) {
      feedback.textContent = dados.erro || "Erro ao consultar a lista.";
      return;
    }

    const encontradas = dados.familias || [];

    if (encontradas.length === 0) {
      feedback.textContent = dados.jaConfirmada
        ? "A resposta desta família já foi registrada! Caso precise alterar algo, fale com os noivos."
        : "Nome não localizado na lista. Verifique a grafia ou fale com os noivos.";
      return;
    }

    feedback.textContent = "";

    if (encontradas.length === 1) {
      selecionarFamilia(encontradas[0]);
      return;
    }

    encontradas.forEach(fam => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-sugestao-familia";
      btn.textContent = `${fam.nomeFamilia} (${fam.membros.join(", ")})`;
      btn.addEventListener("click", () => selecionarFamilia(fam));
      sugestoesDiv.appendChild(btn);
    });
  } catch (erro) {
    console.error("Erro ao buscar família:", erro);
    feedback.textContent = "Não foi possível consultar a lista agora. Tente novamente em instantes.";
  } finally {
    btnBuscar.disabled = false;
  }
}

document.getElementById("btn-buscar-familia").addEventListener("click", buscarFamilia);
document.getElementById("busca-convidado").addEventListener("keydown", e => {
  if (e.key === "Enter") {
    e.preventDefault();
    buscarFamilia();
  }
});

document.getElementById("form-rsvp").addEventListener("submit", async e => {
  e.preventDefault();
  if (!familiaAtual) return;

  const checkboxes = document.querySelectorAll('input[name="membro"]');
  const confirmados = [];
  const naoVao = [];

  checkboxes.forEach(cb => {
    if (cb.checked) {
      confirmados.push(cb.value);
    } else {
      naoVao.push(cb.value);
    }
  });

  const feedback = document.getElementById("rsvp-feedback");
  const botao = document.getElementById("btn-enviar-rsvp");
  const recado = document.getElementById("rsvp-mensagem").value.trim();

  const checkFalta = document.getElementById("check-falta-alguem");
  const inputSugestao = document.getElementById("input-sugestao-faltante");
  const faltaAlguem = checkFalta ? checkFalta.checked : false;
  const sugestaoFaltante = (faltaAlguem && inputSugestao) ? inputSugestao.value.trim() : "";

  if (faltaAlguem && !sugestaoFaltante) {
    feedback.textContent = "Informe quem está faltando no campo acima antes de salvar.";
    inputSugestao.focus();
    return;
  }

  const nomeFamiliaSalva = familiaAtual.nomeFamilia;
  botao.disabled = true;
  feedback.textContent = "Registrando confirmação...";

  try {
    const resposta = await fetch(CONFIG.appsScriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        acao: "salvar_rsvp",
        idFamilia: familiaAtual.id,
        nomeFamilia: nomeFamiliaSalva,
        confirmados,
        naoVao,
        recado,
        sugestaoFaltante
      })
    });

    const dados = await resposta.json();
    if (!dados.ok) {
      feedback.textContent = dados.erro || "Não foi possível salvar agora.";
      return;
    }

    // Oculta a família imediatamente e limpa os campos após salvar
    document.getElementById("form-rsvp").style.display = "none";
    document.getElementById("lista-membros-familia").innerHTML = "";
    document.getElementById("sugestoes-familias").innerHTML = "";
    document.getElementById("rsvp-mensagem").value = "";
    document.getElementById("busca-convidado").value = "";
    familiaAtual = null;

    if (confirmados.length === 0) {
      feedback.textContent = sugestaoFaltante
        ? `Resposta e aviso de convidado faltante registrados para ${nomeFamiliaSalva}!`
        : `Resposta registrada para ${nomeFamiliaSalva}! Sentiremos a falta de vocês.`;
    } else {
      feedback.textContent = sugestaoFaltante
        ? `Confirmação e aviso de convidado faltante enviados! (${confirmados.length} confirmado(s) em ${nomeFamiliaSalva}).`
        : `Confirmação salva! (${confirmados.length} confirmado(s) em ${nomeFamiliaSalva}).`;
    }
  } catch (erro) {
    console.error("Erro ao salvar RSVP:", erro);
    feedback.textContent = "Não foi possível enviar agora. Tente novamente em instantes.";
  } finally {
    botao.disabled = false;
  }
});

// ==========================================
// 6. VITRINE DE PRESENTES E MODAL PIX
// ==========================================
function renderizarPresentes() {
  const container = document.getElementById("lista-presentes");
  container.innerHTML = "";

  const filtrados = presentes.filter(item =>
    filtroAtual === "todos" ? true : item.categoria === filtroAtual
  );

  filtrados.forEach(item => {
    const jaEscolhido = item.unico && itensEscolhidos.has(item.id);

    const card = document.createElement("article");
    card.className = `card-presente ${jaEscolhido ? "indisponivel" : ""}`;

    const rotuloCategoria = item.categoria === "casa" ? "Para Nossa Casa" : "Lua de Mel";

    card.innerHTML = `
      <div>
        ${
          item.imagem
            ? `<div class="presente-foto-wrap">
                 <img
                   src="${item.imagem}"
                   alt="${item.titulo}"
                   class="presente-foto"
                   loading="lazy"
                   onerror="this.parentElement.style.display='none'"
                 />
               </div>`
            : ""
        }
        <span class="badge-categoria">${rotuloCategoria}</span>
        <h3>${item.titulo}</h3>
        <p class="descricao">${item.descricao}</p>
      </div>
      <div>
        <p class="preco">${item.valor}</p>
        ${
          jaEscolhido
            ? `<span class="selo-escolhido largura-total">Já presenteado</span>`
            : `<button class="btn-primario largura-total" data-id="${item.id}">Presentear</button>`
        }
      </div>
    `;

    const botao = card.querySelector("button");
    if (botao) {
      botao.addEventListener("click", () => abrirModal(item));
    }

    container.appendChild(card);
  });
}

document.querySelectorAll(".filtro-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filtro-btn").forEach(b => b.classList.remove("ativo"));
    btn.classList.add("ativo");
    filtroAtual = btn.dataset.filtro;
    renderizarPresentes();
  });
});

const modal = document.getElementById("modal-presente");

function abrirModal(item) {
  itemSelecionado = item;

  document.getElementById("modal-categoria").textContent =
    item.categoria === "casa" ? "Para Nossa Casa" : "Cota de Lua de Mel";
  document.getElementById("modal-titulo").textContent = item.titulo;
  document.getElementById("modal-valor").textContent = item.valor;
  document.getElementById("modal-pix-codigo").value = item.pix;
  document.getElementById("pix-copiado-msg").textContent = "";
  document.getElementById("reserva-feedback").textContent = "";
  document.getElementById("input-nome-presenteador").value = "";

  const blocoReserva = document.getElementById("bloco-reserva-casa");
  const linkLoja = document.getElementById("modal-link-loja");
  if (item.unico) {
    blocoReserva.style.display = "block";
    linkLoja.style.display = item.linkLoja ? "inline-block" : "none";
    if (item.linkLoja) linkLoja.href = item.linkLoja;
  } else {
    blocoReserva.style.display = "none";
  }

  const textoWpp = encodeURIComponent(
    `Olá! Acabei de escolher o presente "${item.titulo}" (${item.valor}) no site do casamento de vocês!`
  );
  document.getElementById("btn-whatsapp-aviso").href =
    `https://wa.me/${CONFIG.whatsappNoivos}?text=${textoWpp}`;

  modal.classList.add("aberto");
  modal.setAttribute("aria-hidden", "false");
}

function fecharModal() {
  modal.classList.remove("aberto");
  modal.setAttribute("aria-hidden", "true");
}

document.getElementById("fechar-modal").addEventListener("click", fecharModal);
modal.addEventListener("click", e => {
  if (e.target === modal) fecharModal();
});

document.getElementById("btn-copiar-pix").addEventListener("click", async () => {
  const campo = document.getElementById("modal-pix-codigo");
  try {
    await navigator.clipboard.writeText(campo.value);
  } catch {
    campo.select();
    document.execCommand("copy");
  }
  document.getElementById("pix-copiado-msg").textContent =
    "Código Pix copiado! Agora cole no app do seu banco.";
});

async function carregarStatusPlanilha() {
  if (!CONFIG.appsScriptUrl) {
    renderizarPresentes();
    return;
  }

  try {
    const resposta = await fetch(`${CONFIG.appsScriptUrl}?acao=status`);
    const dados = await resposta.json();
    if (dados.ok && Array.isArray(dados.presentesEscolhidos)) {
      itensEscolhidos = new Set(dados.presentesEscolhidos);
    }
  } catch (erro) {
    console.warn("Não foi possível consultar a planilha agora:", erro);
  }
  renderizarPresentes();
}

document.getElementById("btn-reservar-item").addEventListener("click", async () => {
  const nome = document.getElementById("input-nome-presenteador").value.trim();
  const feedback = document.getElementById("reserva-feedback");
  const botao = document.getElementById("btn-reservar-item");

  if (!nome) {
    feedback.textContent = "Digite seu nome para registrar o presente.";
    return;
  }

  botao.disabled = true;
  feedback.textContent = "Registrando...";

  try {
    const resposta = await fetch(CONFIG.appsScriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        acao: "reservar_presente",
        idPresente: itemSelecionado.id,
        titulo: itemSelecionado.titulo,
        convidado: nome
      })
    });

    const dados = await resposta.json();

    if (!dados.ok) {
      if (dados.motivo === "ja_escolhido") {
        itensEscolhidos.add(itemSelecionado.id);
        renderizarPresentes();
      }
      feedback.textContent = dados.erro || "Não foi possível reservar este presente.";
      return;
    }

    itensEscolhidos.add(itemSelecionado.id);
    renderizarPresentes();
    feedback.textContent = "Presente reservado com sucesso! Muito obrigado!";
  } catch (erro) {
    console.error("Erro ao reservar presente:", erro);
    feedback.textContent = "Erro ao conectar com a planilha. Tente novamente.";
  } finally {
    botao.disabled = false;
  }
});

carregarStatusPlanilha();