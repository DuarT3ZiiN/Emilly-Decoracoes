/* =========================================================
   Emilly Decorações — interações do site
   ========================================================= */

// >>> Coloque aqui o número do WhatsApp da empresa:
// só números, com 55 (Brasil) + DDD + número. Ex.: 5561999998888
const WHATSAPP = "5561981937360";

const MENSAGEM_PADRAO =
  "Olá! Vi o site da Emilly Decorações e gostaria de agendar uma visita para orçamento.";

function linkWhatsApp(mensagem) {
  return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensagem);
}

/* ---------- Botões de WhatsApp ---------- */
document.querySelectorAll(".js-whatsapp").forEach(function (botao) {
  botao.href = linkWhatsApp(MENSAGEM_PADRAO);
  botao.target = "_blank";
  botao.rel = "noopener";
});

/* ---------- Filtro do portfólio (tipo + cômodo) ---------- */
const filtros = document.querySelectorAll(".filtro");
const cards = document.querySelectorAll(".card");
const avisoVazio = document.getElementById("galeria-vazia");
const escolha = { tipo: "todos", comodo: "todos" };

filtros.forEach(function (filtro) {
  filtro.addEventListener("click", function () {
    const grupo = filtro.dataset.grupo;
    escolha[grupo] = filtro.dataset.filtro;

    // marca o botão escolhido só dentro do mesmo grupo
    filtros.forEach(function (f) {
      if (f.dataset.grupo !== grupo) return;
      const ativo = f === filtro;
      f.classList.toggle("ativo", ativo);
      f.setAttribute("aria-pressed", ativo ? "true" : "false");
    });

    let visiveis = 0;
    cards.forEach(function (card) {
      const okTipo =
        escolha.tipo === "todos" || card.dataset.tipo === escolha.tipo;
      const okComodo =
        escolha.comodo === "todos" || card.dataset.categoria === escolha.comodo;
      card.hidden = !(okTipo && okComodo);
      if (!card.hidden) visiveis++;
    });
    avisoVazio.hidden = visiveis > 0;
  });
});

/* ---------- Botões "Orçamento de cortina/persiana" ---------- */
document.querySelectorAll("[data-produto]").forEach(function (botao) {
  botao.addEventListener("click", function () {
    const campo = document.getElementById("produto");
    campo.value = botao.dataset.produto;
    setTimeout(function () {
      document.getElementById("nome").focus({ preventScroll: true });
    }, 500);
  });
});

/* ---------- Dúvidas frequentes (abre uma por vez) ---------- */
const perguntas = document.querySelectorAll(".faq__pergunta");

perguntas.forEach(function (pergunta) {
  pergunta.addEventListener("click", function () {
    const estavaAberta = pergunta.getAttribute("aria-expanded") === "true";

    perguntas.forEach(function (p) {
      p.setAttribute("aria-expanded", "false");
      p.querySelector(".faq__sinal").textContent = "+";
      p.nextElementSibling.hidden = true;
    });

    if (!estavaAberta) {
      pergunta.setAttribute("aria-expanded", "true");
      pergunta.querySelector(".faq__sinal").textContent = "−";
      pergunta.nextElementSibling.hidden = false;
    }
  });
});

/* ---------- Formulário de orçamento → WhatsApp ---------- */
const form = document.getElementById("form-orcamento");
const erro = document.getElementById("form-erro");

form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nome = form.nome.value.trim();
  const bairro = form.bairro.value.trim();
  const produto = form.produto.value;
  const comodo = form.comodo.value;
  const janelas = form.janelas.value || "1";

  form.nome.setAttribute("aria-invalid", nome ? "false" : "true");
  form.bairro.setAttribute("aria-invalid", bairro ? "false" : "true");

  if (!nome || !bairro) {
    erro.hidden = false;
    (nome ? form.bairro : form.nome).focus();
    return;
  }
  erro.hidden = true;

  const mensagem =
    "Olá! Meu nome é " +
    nome +
    ".\n" +
    "Gostaria de um orçamento.\n" +
    "• Procuro: " +
    produto +
    "\n" +
    "• Endereço: " +
    bairro +
    "\n" +
    "• Cômodo: " +
    comodo +
    "\n" +
    "• Nº de janelas ou portas: " +
    janelas;

  window.open(linkWhatsApp(mensagem), "_blank", "noopener");
});
