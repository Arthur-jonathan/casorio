// ==========================================
// 1. CONFIGURAÇÕES PRINCIPAIS
// ==========================================
const CONFIG = {
  dataCasamento: "2027-05-29T11:11:00",
  whatsappNoivos: "5511993821178",
  appsScriptUrl:
    "https://script.google.com/macros/s/AKfycbyIZtCgibxrmqAapGgV9iJL3L3S7Xf-w2icPAGKqBk01kcKbJNQ52JROTHPI80gQmQAag/exec",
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
    linkPagamento: "https://mpago.la/2HdPejQ",
    // Cole abaixo o Pix Copia e Cola INTEIRO de R$ 240,00 quando gerar no banco (opcional se usar só o link acima)
    pix: "",
    // Troque pelo link da Shopee quando quiser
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
    linkPagamento: "",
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
    linkPagamento: "",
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
    linkPagamento: "",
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
    linkPagamento: "",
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
    linkPagamento: "",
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
    linkPagamento: "",
    pix: "00020126500014br.gov.bcb.pix0128arthur.lima.270887@gmail.com5204000053039865406300.005802BR5924Arthur Jonathan da Silva6009Sao Paulo62240520daqr19322782361749196304A0D2",
  },
];

let itensEscolhidos = new Set();
let filtroAtual = "todos";
let itemSelecionado = null;
let familiaAtual = null;
let ultimoEnderecoLiberado = "";

async function copiarTexto(texto) {
  try {
    await navigator.clipboard.writeText(texto);
  } catch {
    const temp = document.createElement("textarea");
    temp.value = texto;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
  }
}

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
// 6. VITRINE DE PRESENTES, QR CODE E ENDEREÇO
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
      Nós escolhemos cada item abaixo com muito carinho! Você pode nos abençoar em dinheiro
      <strong>diretamente via Pix (QR Code ou Copia e Cola)</strong> ou, se preferir,
      <strong>comprar o produto físico diretamente na loja</strong> pelo link de cada item.
    </p>
    <p>
      <strong>Quer comprar na loja?</strong> Basta abrir o presente desejado e confirmar com seu nome:
      nossa lista se atualiza automaticamente para evitar itens repetidos e o
      <strong>endereço de entrega aparece na hora</strong> junto com o link da loja.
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

function garantirBoxEndereco() {
  let boxEndereco = document.getElementById("box-endereco-entrega");
  const blocoReserva = document.getElementById("bloco-reserva-casa");

  if (!boxEndereco && blocoReserva) {
    boxEndereco = document.createElement("div");
    boxEndereco.id = "box-endereco-entrega";
    boxEndereco.className = "box-endereco-entrega";
    boxEndereco.style.display = "none";
    boxEndereco.innerHTML = `
      <p class="endereco-titulo">Endereço para entrega do presente:</p>
      <p id="texto-endereco-entrega" class="endereco-texto"></p>
      <div class="endereco-acoes">
        <button type="button" id="btn-copiar-endereco" class="btn-primario largura-total">
          Copiar endereço de entrega
        </button>
        <a
          id="btn-ir-loja-pos-reserva"
          class="btn-dourado largura-total"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ir para a loja finalizar compra
        </a>
      </div>
      <p id="endereco-copiado-msg" class="feedback-sucesso"></p>
      <small class="endereco-obs">Se você abençoou em dinheiro (Pix/Cartão), não precisa usar este endereço — muito obrigado!</small>
    `;
    blocoReserva.appendChild(boxEndereco);

    document
      .getElementById("btn-copiar-endereco")
      .addEventListener("click", async () => {
        if (!ultimoEnderecoLiberado) return;
        await copiarTexto(ultimoEnderecoLiberado);
        document.getElementById("endereco-copiado-msg").textContent =
          "Endereço copiado! Agora é só colar na tela de entrega da loja.";
      });
  }

  return boxEndereco;
}

function abrirModal(item) {
  itemSelecionado = item;
  ultimoEnderecoLiberado = "";

  document.getElementById("modal-categoria").textContent =
    item.categoria === "casa" ? "Para Nossa Casa" : "Cota de Lua de Mel";
  document.getElementById("modal-titulo").textContent = item.titulo;

  const modalValor = document.getElementById("modal-valor");
  modalValor.textContent = item.valor;

  // 1. Aviso explicativo dentro do modal
  let avisoModal = document.getElementById("modal-aviso-pagamento");
  if (!avisoModal && modalValor && modalValor.parentElement) {
    avisoModal = document.createElement("div");
    avisoModal.id = "modal-aviso-pagamento";
    avisoModal.className = "aviso-modal-pagamento";
    modalValor.insertAdjacentElement("afterend", avisoModal);
  }

  if (avisoModal) {
    avisoModal.innerHTML = item.unico
      ? `<p><strong>Opção 1 — Abençoar em dinheiro:</strong> use o QR Code ou o Pix abaixo.</p>
         <p><strong>Opção 2 — Comprar na loja:</strong> informe seu nome lá embaixo para confirmar o presente — a lista atualiza sozinha e libera nosso <strong>endereço de entrega + link da loja</strong> na hora.</p>`
      : `<p>Você pode enviar esta cota de Lua de Mel diretamente para nós pelo QR Code ou Pix Copia e Cola abaixo.</p>`;
  }

  // 2. Bloco principal de QR Code + botão opcional do Mercado Pago
  let blocoQrDinheiro = document.getElementById("modal-qr-dinheiro-wrap");
  if (!blocoQrDinheiro && avisoModal) {
    blocoQrDinheiro = document.createElement("div");
    blocoQrDinheiro.id = "modal-qr-dinheiro-wrap";
    blocoQrDinheiro.className = "bloco-link-pagamento";
    blocoQrDinheiro.innerHTML = `
      <div id="modal-qr-box" class="pix-qr-wrap">
        <img id="modal-qr-img" class="pix-qr-img" alt="QR Code para pagamento" />
        <small id="modal-qr-legenda"></small>
      </div>
      <a id="btn-link-pagamento" class="btn-dourado largura-total btn-mp" target="_blank" rel="noopener noreferrer">
        Pagar com Cartão ou Pix (Mercado Pago)
      </a>
    `;
    avisoModal.insertAdjacentElement("afterend", blocoQrDinheiro);
  }

  const temPixValido = Boolean(
    item.pix && item.pix.startsWith("000201") && item.pix.length > 100,
  );
  const temLinkPagamento = Boolean(
    item.linkPagamento && item.linkPagamento.startsWith("http"),
  );

  const qrBox = document.getElementById("modal-qr-box");
  const qrImg = document.getElementById("modal-qr-img");
  const qrLegenda = document.getElementById("modal-qr-legenda");
  const btnMp = document.getElementById("btn-link-pagamento");

  if (qrBox && qrImg && qrLegenda) {
    if (temPixValido) {
      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=10&data=${encodeURIComponent(item.pix)}`;
      qrLegenda.textContent =
        "Aponte a câmera do app do seu banco para o QR Code Pix";
      qrBox.style.display = "flex";
    } else if (temLinkPagamento) {
      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=10&data=${encodeURIComponent(item.linkPagamento)}`;
      qrLegenda.textContent =
        "Aponte a câmera do celular para abrir o link de pagamento";
      qrBox.style.display = "flex";
    } else {
      qrBox.style.display = "none";
    }
  }

  if (btnMp) {
    if (temLinkPagamento) {
      btnMp.href = item.linkPagamento;
      btnMp.style.display = "block";
    } else {
      btnMp.style.display = "none";
    }
  }

  // 3. Campo de Pix Copia e Cola (só aparece quando o código Pix está completo)
  const campoPix = document.getElementById("modal-pix-codigo");
  const blocoPix = campoPix ? campoPix.closest(".bloco-pix") : null;
  if (blocoPix) {
    blocoPix.style.display = temPixValido ? "block" : "none";
  }
  if (campoPix && temPixValido) {
    campoPix.value = item.pix;
  }

  document.getElementById("pix-copiado-msg").textContent = "";
  document.getElementById("reserva-feedback").textContent = "";

  const inputNome = document.getElementById("input-nome-presenteador");
  inputNome.value = "";
  inputNome.placeholder = "Digite seu nome";

  const btnReservar = document.getElementById("btn-reservar-item");
  btnReservar.disabled = false;

  const boxEndereco = garantirBoxEndereco();
  if (boxEndereco) {
    boxEndereco.style.display = "none";
    document.getElementById("endereco-copiado-msg").textContent = "";
  }

  // 4. Bloco de compra na loja + reserva automática + liberação do endereço
  const blocoReserva = document.getElementById("bloco-reserva-casa");
  const linkLoja = document.getElementById("modal-link-loja");

  if (item.unico) {
    blocoReserva.style.display = "block";
    linkLoja.style.display = item.linkLoja ? "inline-block" : "none";
    if (item.linkLoja) {
      linkLoja.href = item.linkLoja;
      linkLoja.textContent = "Conferir produto na loja antes de reservar →";
    }

    const instrucao = blocoReserva.querySelector(".instrucao-reserva");
    if (instrucao) {
      instrucao.innerHTML =
        "<strong>Vai comprar na loja ou já fez o pagamento?</strong> Confirme com seu nome para dar baixa na lista e liberar nosso endereço de entrega:";
    }
    btnReservar.textContent = "Confirmar e liberar endereço";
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
    await copiarTexto(campo.value);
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
    feedback.textContent = "Registrando e liberando endereço...";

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
        botao.disabled = false;
        return;
      }

      itensEscolhidos.add(itemSelecionado.id);
      renderizarPresentes();
      feedback.textContent =
        "Presente confirmado na nossa lista! Muito obrigado!";

      // Libera automaticamente o endereço e o botão direto para a loja
      const boxEndereco = garantirBoxEndereco();
      if (boxEndereco && dados.enderecoEntrega) {
        ultimoEnderecoLiberado = dados.enderecoEntrega;
        document.getElementById("texto-endereco-entrega").textContent =
          dados.enderecoEntrega;

        const btnIrLoja = document.getElementById("btn-ir-loja-pos-reserva");
        if (itemSelecionado.linkLoja) {
          btnIrLoja.href = itemSelecionado.linkLoja;
          btnIrLoja.style.display = "block";
        } else {
          btnIrLoja.style.display = "none";
        }

        boxEndereco.style.display = "block";
        boxEndereco.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    } catch (erro) {
      console.error("Erro ao reservar presente:", erro);
      feedback.textContent =
        "Erro ao conectar com a planilha. Tente novamente.";
      botao.disabled = false;
    }
  });

inserirAvisoPresentes();
carregarStatusPlanilha();
