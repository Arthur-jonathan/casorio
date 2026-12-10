// ==========================================
// 1. CONFIGURAÇÕES PRINCIPAIS
// ==========================================
const CONFIG = {
  dataCasamento: "2027-05-29T11:00:00",
  whatsappNoivos: "5511999999999", // DDI + DDD + Número (só números)
  appsScriptUrl: "" // URL do Google Apps Script quando conectar a planilha
};

// ==========================================
// 2. ANIMAÇÃO DE ABERTURA DO ENVELOPE (A&A)
// ==========================================
const envelopeWrapper = document.getElementById("envelope-wrapper");
const telaEnvelope = document.getElementById("tela-envelope");

function abrirConvite() {
  if (envelopeWrapper.classList.contains("aberto")) return;
  envelopeWrapper.classList.add("aberto");

  // Aguarda a aba abrir e a carta subir antes de revelar o site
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
// 3. LISTA DE FAMÍLIAS E CONVIDADOS ESTIPULADOS
// Cadastre aqui cada família e exatamente quem está convidado
// ==========================================
const familiasConvidados = [
  {
    id: "fam-1",
    nomeFamilia: "Família do Tio Joca e Tia Mônica",
    membros: ["Tio Joca", "Tia Mônica"]
  },
  {
    id: "fam-2",
    nomeFamilia: "Família da Tia Adália",
    membros: ["Tia Adália"]
  },
  {
    id: "fam-3",
    nomeFamilia: "Daniel e Larissa",
    membros: ["Daniel", "Larissa Facioli"]
  },
  {
    id: "fam-4",
    nomeFamilia: "Leandro e Vitória",
    membros: ["Leandro", "Vitória"]
  },
  {
    id: "fam-5",
    nomeFamilia: "Patrick e Acompanhante",
    membros: ["Patrick", "Acompanhante do Patrick"]
  }
];

// ==========================================
// 4. LISTA DE PRESENTES (CASA + LUA DE MEL)
// ==========================================
const presentes = [
  {
    id: "casa-1",
    categoria: "casa",
    unico: true,
    titulo: "Jogo de Panelas Antiaderente",
    descricao: "Para estrearmos nossa cozinha preparando as primeiras receitas juntos.",
    valor: "R$ 240,00",
    pix: "COLE_AQUI_SEU_PIX_COPIA_E_COLA_240",
    linkLoja: "https://www.amazon.com.br/"
  },
  {
    id: "casa-2",
    categoria: "casa",
    unico: true,
    titulo: "Micro-ondas 20L (110V)",
    descricao: "O salvador oficial dos dias corridos de trabalho e faculdade.",
    valor: "R$ 480,00",
    pix: "COLE_AQUI_SEU_PIX_COPIA_E_COLA_480",
    linkLoja: "https://www.amazon.com.br/"
  },
  {
    id: "casa-3",
    categoria: "casa",
    unico: true,
    titulo: "Jogo de Cama Casal Algodão",
    descricao: "Conforto garantido para nossa casa nova.",
    valor: "R$ 160,00",
    pix: "COLE_AQUI_SEU_PIX_COPIA_E_COLA_160",
    linkLoja: "https://www.mercadolivre.com.br/"
  },
  {
    id: "viagem-1",
    categoria: "viagem",
    unico: false,
    titulo: "Café da Manhã Reforçado",
    descricao: "Pão de queijo, café quentinho e vista para as montanhas.",
    valor: "R$ 50,00",
    pix: "COLE_AQUI_SEU_PIX_COPIA_E_COLA_50"
  },
  {
    id: "viagem-2",
    categoria: "viagem",
    unico: false,
    titulo: "Tanque Cheio para a Estrada",
    descricao: "Ajude os noivos a pegarem a estrada sem olhar o ponteiro.",
    valor: "R$ 100,00",
    pix: "COLE_AQUI_SEU_PIX_COPIA_E_COLA_100"
  },
  {
    id: "viagem-3",
    categoria: "viagem",
    unico: false,
    titulo: "Jantar Romântico a Dois",
    descricao: "Uma noite especial para comemorar o primeiro dia de casados.",
    valor: "R$ 150,00",
    pix: "COLE_AQUI_SEU_PIX_COPIA_E_COLA_150"
  },
  {
    id: "viagem-4",
    categoria: "viagem",
    unico: false,
    titulo: "Uma Diária no Chalé",
    descricao: "Descanso merecido depois de toda a correria dos preparativos.",
    valor: "R$ 300,00",
    pix: "COLE_AQUI_SEU_PIX_COPIA_E_COLA_300"
  }
];

let itensEscolhidos = new Set();
let filtroAtual = "todos";
let itemSelecionado = null;
let familiaAtual = null;

// ==========================================
// 5. CONTAGEM REGRESSIVA (29 DE MAIO DE 2027)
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
// 6. BUSCA E CONFIRMAÇÃO POR FAMÍLIA (RSVP)
// ==========================================
function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function selecionarFamilia(familia) {
  familiaAtual = familia;
  document.getElementById("sugestoes-familias").innerHTML = "";
  document.getElementById("rsvp-feedback").textContent = "";

  const painel = document.getElementById("form-rsvp");
  const titulo = document.getElementById("titulo-familia");
  const listaMembros = document.getElementById("lista-membros-familia");

  titulo.textContent = familia.nomeFamilia;
  listaMembros.innerHTML = "";

  familia.membros.forEach((membro, index) => {
    const label = document.createElement("label");
    label.className = "item-membro";
    label.innerHTML = `
      <input type="checkbox" name="membro" value="${membro}" id="membro-${index}" checked />
      <span>${membro}</span>
    `;
    listaMembros.appendChild(label);
  });

  painel.style.display = "block";
}

function buscarFamilia() {
  const termo = normalizarTexto(document.getElementById("busca-convidado").value);
  const sugestoesDiv = document.getElementById("sugestoes-familias");
  const painel = document.getElementById("form-rsvp");
  const feedback = document.getElementById("rsvp-feedback");

  sugestoesDiv.innerHTML = "";
  painel.style.display = "none";
  feedback.textContent = "";

  if (termo.length < 2) {
    feedback.textContent = "Digite pelo menos 2 letras do seu nome.";
    return;
  }

  const encontradas = familiasConvidados.filter(fam => {
    const bateNomeFamilia = normalizarTexto(fam.nomeFamilia).includes(termo);
    const bateAlgumMembro = fam.membros.some(m => normalizarTexto(m).includes(termo));
    return bateNomeFamilia || bateAlgumMembro;
  });

  if (encontradas.length === 0) {
    feedback.textContent = "Nome não localizado na lista. Verifique a grafia ou fale com os noivos.";
    return;
  }

  if (encontradas.length === 1) {
    selecionarFamilia(encontradas[0]);
    return;
  }

  // Se encontrar mais de uma família parecida, mostra botões para escolher
  encontradas.forEach(fam => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-sugestao-familia";
    btn.textContent = `${fam.nomeFamilia} (${fam.membros.join(", ")})`;
    btn.addEventListener("click", () => selecionarFamilia(fam));
    sugestoesDiv.appendChild(btn);
  });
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

  const payload = {
    tipo: "rsvp",
    nome: `${familiaAtual.nomeFamilia} | Confirmados: ${confirmados.join(", ") || "Nenhum"}`,
    comparece: confirmados.length > 0 ? "Sim" : "Nao",
    acompanhantes: confirmados.length,
    mensagem: `Ausentes: ${naoVao.join(", ") || "Nenhum"} | Recado: ${document.getElementById("rsvp-mensagem").value.trim()}`
  };

  botao.disabled = true;
  feedback.textContent = "Registrando confirmação...";

  try {
    if (CONFIG.appsScriptUrl) {
      await fetch(CONFIG.appsScriptUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
    }
    feedback.textContent = `Confirmação salva! (${confirmados.length} confirmado(s) em ${familiaAtual.nomeFamilia}).`;
  } catch (erro) {
    feedback.textContent = "Não foi possível enviar agora. Tente novamente em instantes.";
  } finally {
    botao.disabled = false;
  }
});

// ==========================================
// 7. VITRINE DE PRESENTES E MODAL PIX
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
  const codigo = document.getElementById("modal-pix-codigo").value;
  await navigator.clipboard.writeText(codigo);
  document.getElementById("pix-copiado-msg").textContent =
    "Código Pix copiado! Agora cole no app do seu banco.";
});

async function carregarStatusPlanilha() {
  if (!CONFIG.appsScriptUrl) {
    renderizarPresentes();
    return;
  }

  try {
    const resposta = await fetch(CONFIG.appsScriptUrl);
    const dados = await resposta.json();
    if (Array.isArray(dados.escolhidos)) {
      itensEscolhidos = new Set(dados.escolhidos);
    }
  } catch (erro) {
    console.warn("Não foi possível consultar a planilha agora:", erro);
  }
  renderizarPresentes();
}

document.getElementById("btn-reservar-item").addEventListener("click", async () => {
  const nome = document.getElementById("input-nome-presenteador").value.trim();
  const feedback = document.getElementById("reserva-feedback");

  if (!nome) {
    feedback.textContent = "Digite seu nome para registrar o presente.";
    return;
  }

  feedback.textContent = "Registrando...";

  if (CONFIG.appsScriptUrl) {
    try {
      await fetch(CONFIG.appsScriptUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          tipo: "presente",
          idItem: itemSelecionado.id,
          nomeItem: itemSelecionado.titulo,
          convidado: nome
        })
      });
    } catch (erro) {
      feedback.textContent = "Erro ao conectar com a planilha. Tente novamente.";
      return;
    }
  }

  itensEscolhidos.add(itemSelecionado.id);
  renderizarPresentes();
  feedback.textContent = "Presente reservado com sucesso! Muito obrigado!";
});

carregarStatusPlanilha();