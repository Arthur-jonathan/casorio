// ==========================================
// 1. CONFIGURAÇÕES PRINCIPAIS
// ==========================================
const CONFIG = {
  dataCasamento: "2027-05-29T11:11:00",
  whatsappNoivos: "5511993821178",
  appsScriptUrl:
    "https://script.google.com/macros/s/AKfycbwSwFoIDdvbf5QEEgIpvPWMC8W6g29dQyEkNQV0gNRjioLoo_blBxazIhe_uKI85CiAaA/exec",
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
envelopeWrapper.addEventListener("keydown", (e) => {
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
    descricao:
      "Para estrearmos nossa cozinha preparando as primeiras receitas juntos.",
    valor: "R$ 240,00",
    imagem: "img/presentes/panelas.jpg",
    // ATENÇÃO: cole abaixo o código Pix Copia e Cola INTEIRO de R$ 240,00 (este estava cortado)
    pix: "00020126500014br.gov.bcb.pix0128arthur.lima.270887@gmail.com5204000053039865406240.005802BR5924Arthur",
    linkLoja:
      "https://www.magazineluiza.com.br/conjunto-de-panelas-10-pecas-aluminio-antiaderente-cappucciono-com-utensilios-e-tampa-firenze/p/ge8g16cfg4/ud/cjpn/",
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
    linkLoja:
      "https://www.magazineluiza.com.br/jogo-de-potes-de-plastico-hermeticos-electrolux-com-tampa-a23122901-12-pecas/p/234782800/ud/poud/",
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
    linkLoja:
      "https://produto.mercadolivre.com.br/MLB-5649406752-jogo-de-cama-casal-04-pecas-400-fios-com-elastico-aveludado-_JM",
  },
  {
    id: "viagem-1",
    categoria: "viagem",
    unico: false,
    titulo: "Café da Manhã Reforçado",
    descricao: "Pão de queijo, café quentinho e vista para as montanhas.",
    valor: "R$ 50,00",
    imagem: "img/presentes/cafe-manha.jpg",
    pix: "00020126500014br.gov.bcb.pix0128arthur.lima.270887@gmail.com520400005303986540550.005802BR5924Arthur Jonathan da Silva6009Sao Paulo62240520daqr193227823623296663041052",
  },
  {
    id: "viagem-2",
    categoria: "viagem",
    unico: false,
    titulo: "Tanque Cheio para a Estrada",
    descricao: "Ajude os noivos a pegarem a estrada sem olhar o ponteiro.",
    valor: "R$ 100,00",
    imagem: "img/presentes/tanque-cheio.jpg",
    pix: "00020126500014br.gov.bcb.pix0128arthur.lima.270887@gmail.com5204000053039865406100.005802BR5924Arthur Jonathan da Silva6009Sao Paulo62240520daqr193227823620255363042807",
  },
  {
    id: "viagem-3",
    categoria: "viagem",
    unico: false,
    titulo: "Jantar Romântico a Dois",
    descricao: "Uma noite especial para comemorar o primeiro dia de casados.",
    valor: "R$ 150,00",
    imagem: "img/presentes/jantar.jpg",
    pix: "00020126500014br.gov.bcb.pix0128arthur.lima.270887@gmail.com5204000053039865406150.005802BR5924Arthur Jonathan da Silva6009Sao Paulo62240520daqr193227823614398963044E71",
  },
  {
    id: "viagem-4",
    categoria: "viagem",
    unico: false,
    titulo: "Uma Diária no Chalé",
    descricao: "Descanso merecido depois de toda a correria dos preparativos.",
    valor: "R$ 300,00",
    imagem: "img/presentes/diaria-chale.jpg",
    pix: "00020126500014br.gov.bcb.pix0128arthur.lima.270887@gmail.com5204000053039865406300.005802BR5924Arthur Jonathan da Silva6009Sao Paulo62240520daqr19322782361749196304A0D2",
  },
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
  document.getElementById("minutos").textContent = String(minutos).padStart(
    2,
    "0",
  );
  document.getElementById("segundos").textContent = String(segundos).padStart(
    2,
    "0",
  );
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
      `${CONFIG.appsScriptUrl}?acao=buscar_familia&termo=${encodeURIComponent(termo)}`,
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

    encontradas.forEach((fam) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-sugestao-familia";
      btn.textContent = `${fam.nomeFamilia} (${fam.membros.join(", ")})`;
      btn.addEventListener("click", () => selecionarFamilia(fam));
      sugestoesDiv.appendChild(btn);
    });
  } catch (erro) {
    console.error("Erro ao buscar família:", erro);
    feedback.textContent =
      "Não foi possível consultar a lista agora. Tente novamente em instantes.";
  } finally {
    btnBuscar.disabled = false;
  }
}

document
  .getElementById("btn-buscar-familia")
  .addEventListener("click", buscarFamilia);
document.getElementById("busca-convidado").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    buscarFamilia();
  }
});

document.getElementById("form-rsvp").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!familiaAtual) return;

  const checkboxes = document.querySelectorAll('input[name="membro"]');
  const confirmados = [];
  const naoVao = [];

  checkboxes.forEach((cb) => {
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
  const sugestaoFaltante =
    faltaAlguem && inputSugestao ? inputSugestao.value.trim() : "";

  if (faltaAlguem && !sugestaoFaltante) {
    feedback.textContent =
      "Informe quem está faltando no campo acima antes de salvar.";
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
        sugestaoFaltante,
      }),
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
    feedback.textContent =
      "Não foi possível enviar agora. Tente novamente em instantes.";
  } finally {
    botao.disabled = false;
  }
});

// ==========================================
// 6. VITRINE DE PRESENTES, AVISOS E MODAL PIX
// ==========================================
function inserirAvisoPresentes() {
  if (document.getElementById("aviso-geral-presentes")) return;

  const alvo =
    document.querySelector(".filtros") ||
    document.getElementById("lista-presentes");
  if (!alvo || !alvo.parentElement) return;

  const aviso = document.createElement("div");
  aviso.id = "aviso-geral-presentes";
  aviso.className = "aviso-presentes";
  aviso.innerHTML = `
    <p class="aviso-presentes-titulo">Como funciona nossa lista de presentes</p>
    <p>
      Nós escolhemos cada item abaixo com muito carinho! Você pode nos presentear
      <strong>enviando o valor diretamente para nós via Pix</strong> (QR Code ou Copia e Cola) ou,
      se preferir, <strong>comprando o produto diretamente no site da loja</strong> pelo link de cada item.
    </p>
    <p>
      <strong>Atenção:</strong> caso compre o presente diretamente no site da loja (ou faça o Pix de um item da casa),
      abra o item aqui e <strong>confirme a compra com seu nome</strong> para que ele se atualize automaticamente na nossa lista.
    </p>
  `;

  alvo.parentElement.insertBefore(aviso, alvo);
}

function renderizarPresentes() {
  const container = document.getElementById("lista-presentes");
  container.innerHTML = "";

  const filtrados = presentes.filter((item) =>
    filtroAtual === "todos" ? true : item.categoria === filtroAtual,
  );

  filtrados.forEach((item) => {
    const jaEscolhido = item.unico && itensEscolhidos.has(item.id);

    const card = document.createElement("article");
    card.className = `card-presente ${jaEscolhido ? "indisponivel" : ""}`;

    const rotuloCategoria =
      item.categoria === "casa" ? "Para Nossa Casa" : "Lua de Mel";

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

document.querySelectorAll(".filtro-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".filtro-btn")
      .forEach((b) => b.classList.remove("ativo"));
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

  const modalValor = document.getElementById("modal-valor");
  modalValor.textContent = item.valor;

  // 1. Mensagem explicativa dentro da janela do presente
  let avisoModal = document.getElementById("modal-aviso-pagamento");
  if (!avisoModal && modalValor && modalValor.parentElement) {
    avisoModal = document.createElement("div");
    avisoModal.id = "modal-aviso-pagamento";
    avisoModal.className = "aviso-modal-pagamento";
    modalValor.insertAdjacentElement("afterend", avisoModal);
  }

  if (avisoModal) {
    avisoModal.innerHTML = item.unico
      ? `<p>Nós escolhemos este produto com carinho! Você pode <strong>pagar o valor diretamente para nós via Pix</strong> abaixo ou <strong>comprar direto no site da loja</strong>.</p>
         <p><strong>Comprou no site (ou fez o Pix)?</strong> Coloque seu nome lá embaixo e confirme o presente para que nossa lista se atualize automaticamente e evite itens repetidos.</p>`
      : `<p>Você pode enviar esta cota de Lua de Mel <strong>diretamente para nós via Pix</strong>, escaneando o QR Code ou usando o Copia e Cola abaixo.</p>`;
  }

  // 2. QR Code dinâmico + Pix Copia e Cola
  const campoPix = document.getElementById("modal-pix-codigo");
  campoPix.value = item.pix;

  let containerQr = document.getElementById("modal-pix-qr-wrap");
  if (!containerQr && campoPix && campoPix.parentElement) {
    containerQr = document.createElement("div");
    containerQr.id = "modal-pix-qr-wrap";
    containerQr.className = "pix-qr-wrap";
    containerQr.innerHTML = `
      <img id="modal-pix-qr" class="pix-qr-img" alt="QR Code Pix" />
      <small>Aponte a câmera do app do banco para o QR Code ou use o Pix Copia e Cola abaixo</small>
    `;
    campoPix.parentElement.insertBefore(containerQr, campoPix);
  }

  const imgQr = document.getElementById("modal-pix-qr");
  if (imgQr && containerQr) {
    if (item.pix && item.pix.startsWith("000201")) {
      imgQr.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=10&data=${encodeURIComponent(item.pix)}`;
      containerQr.style.display = "flex";
    } else {
      containerQr.style.display = "none";
    }
  }

  document.getElementById("pix-copiado-msg").textContent = "";
  document.getElementById("reserva-feedback").textContent = "";

  const inputNome = document.getElementById("input-nome-presenteador");
  inputNome.value = "";
  inputNome.placeholder = "Seu nome para marcar como comprado";

  // 3. Bloco de compra na loja + atualização automática da planilha
  const blocoReserva = document.getElementById("bloco-reserva-casa");
  const linkLoja = document.getElementById("modal-link-loja");
  if (item.unico) {
    blocoReserva.style.display = "block";
    linkLoja.style.display = item.linkLoja ? "inline-block" : "none";
    if (item.linkLoja) linkLoja.href = item.linkLoja;

    const instrucao = blocoReserva.querySelector(".instrucao-reserva");
    if (instrucao) {
      instrucao.innerHTML =
        "<strong>Comprou direto no site da loja (ou fez o Pix)?</strong> Coloque seu nome abaixo e confirme para atualizar nossa lista automaticamente:";
    }
    const btnReservar = document.getElementById("btn-reservar-item");
    if (btnReservar) {
      btnReservar.textContent = "Confirmar compra";
    }
  } else {
    blocoReserva.style.display = "none";
  }

  const textoWpp = encodeURIComponent(
    `Olá! Acabei de escolher o presente "${item.titulo}" (${item.valor}) no site do casamento de vocês!`,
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
modal.addEventListener("click", (e) => {
  if (e.target === modal) fecharModal();
});

document
  .getElementById("btn-copiar-pix")
  .addEventListener("click", async () => {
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

document
  .getElementById("btn-reservar-item")
  .addEventListener("click", async () => {
    const nome = document
      .getElementById("input-nome-presenteador")
      .value.trim();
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
          convidado: nome,
        }),
      });

      const dados = await resposta.json();

      if (!dados.ok) {
        if (dados.motivo === "ja_escolhido") {
          itensEscolhidos.add(itemSelecionado.id);
          renderizarPresentes();
        }
        feedback.textContent =
          dados.erro || "Não foi possível reservar este presente.";
        return;
      }

      itensEscolhidos.add(itemSelecionado.id);
      renderizarPresentes();
      feedback.textContent =
        "Presente confirmado na nossa lista! Muito obrigado!";
    } catch (erro) {
      console.error("Erro ao reservar presente:", erro);
      feedback.textContent =
        "Erro ao conectar com a planilha. Tente novamente.";
    } finally {
      botao.disabled = false;
    }
  });

inserirAvisoPresentes();
carregarStatusPlanilha();
