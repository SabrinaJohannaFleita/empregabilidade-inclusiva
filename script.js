const vagas = [
  {
    titulo: "Auxiliar de Atendimento Comunitário",
    categoria: "atendimento",
    local: "Centro — Governador Celso Ramos/SC",
    detalhe: "Jornada reduzida, assento ergonômico e apoio na leitura de telas."
  },
  {
    titulo: "Apoio Administrativo e Organização de Arquivos",
    categoria: "administrativo",
    local: "Palmas — Governador Celso Ramos/SC",
    detalhe: "Ambiente climatizado, acesso por rampa e instruções passo a passo."
  },
  {
    titulo: "Auxiliar de Serviços e Conservação Local",
    categoria: "servicos",
    local: "Areias de Baixo — Governador Celso Ramos/SC",
    detalhe: "Rotina estruturada com pausas programadas e orientação presencial."
  }
];

let escalaFonte = 1;
const listaVagas = document.getElementById("lista-vagas");
const selectVaga = document.getElementById("vagaSelecionada");

function carregarSelectVagas() {
  selectVaga.innerHTML = vagas
    .map((v) => `<option value="${v.titulo}">${v.titulo} (${v.local})</option>`)
    .join("");
}

function renderizarVagas(filtro = "todas") {
  const filtradas = filtro === "todas" ? vagas : vagas.filter((v) => v.categoria === filtro);
  listaVagas.innerHTML = filtradas
    .map(
      (v) => `
      <article class="card vaga">
        <h3>${v.titulo}</h3>
        <p><strong>Local:</strong> ${v.local}</p>
        <p>${v.detalhe}</p>
        <span class="badge">Acessível para PCD e idosos</span>
      </article>
    `
    )
    .join("");
}

document.getElementById("btnFonteMais").addEventListener("click", () => {
  escalaFonte = Math.min(1.35, +(escalaFonte + 0.1).toFixed(2));
  document.documentElement.style.setProperty("--font-scale", escalaFonte);
});

document.getElementById("btnFonteNormal").addEventListener("click", () => {
  escalaFonte = 1;
  document.documentElement.style.setProperty("--font-scale", 1);
});

document.getElementById("btnContraste").addEventListener("click", () => {
  document.body.classList.toggle("alto-contraste");
});

document.querySelectorAll(".filtro-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    renderizarVagas(btn.dataset.filtro);
  });
});

document.getElementById("formCandidatura").addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = document.getElementById("nome").value.trim();
  const vaga = document.getElementById("vagaSelecionada").value;
  const msg = document.getElementById("msgSucesso");
  msg.style.display = "block";
  msg.textContent = `Cadastro registrado para ${nome} na vaga "${vaga}". (Protótipo educacional — Atividade Extensionista II)`;
  e.target.reset();
  carregarSelectVagas();
});

carregarSelectVagas();
renderizarVagas();