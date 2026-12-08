const vagas = [
  {
    titulo: "Programa Governador Mais Empregos (Prefeitura Municipal)",
    categoria: "portais",
    local: "Governador Celso Ramos/SC",
    detalhe: "Canal oficial da Prefeitura com divulgação semanal de vagas locais no município, incluindo oportunidades para PCD e diversos níveis de escolaridade.",
    fonte: "Prefeitura de Governador Celso Ramos",
    link: "https://governadorcelsoramos.sc.gov.br/"
  },
  {
    titulo: "Vagas para Pessoa com Deficiência (PCD) — Logística e Apoio",
    categoria: "pcd",
    local: "Governador Celso Ramos/SC",
    detalhe: "Oportunidades divulgadas na região (como Auxiliar Logístico e Representante de Envios exclusivos para PCD) nos balcões locais e portais parceiros.",
    fonte: "Portal SINE / Indeed Local",
    link: "https://br.indeed.com/q-sine-l-governador-celso-ramos,-sc-vagas.html"
  },
  {
    titulo: "Auxiliar de Logística e Expedição — Sem Experiência",
    categoria: "sem-experiencia",
    local: "Governador Celso Ramos/SC",
    detalhe: "Vagas operacionais presenciais na região que não exigem experiência prévia, com benefícios e transporte fretado conforme disponibilidade das empresas locais.",
    fonte: "Indeed — Governador Celso Ramos",
    link: "https://br.indeed.com/l-governador-celso-ramos,-sc-vagas.html"
  },
  {
    titulo: "Serviços Gerais, Atendimento e Jovem Aprendiz",
    categoria: "sem-experiencia",
    local: "Governador Celso Ramos/SC",
    detalhe: "Listagem atualizada de oportunidades em comércio, conservação, recepção e programas de aprendizagem na cidade.",
    fonte: "BNE — Vagas Governador Celso Ramos",
    link: "https://www.bne.com.br/vagas-de-emprego-em-governador-celso-ramos-sc"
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
        <p><strong>Fonte oficial / portal:</strong> ${v.fonte}</p>
        <a class="btn-link" href="${v.link}" target="_blank" rel="noopener noreferrer">Acessar canal oficial ↗</a>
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
  msg.textContent = `Solicitação de apoio registrada para ${nome} em "${vaga}". (Protótipo educacional — Atividade Extensionista II)`;
  e.target.reset();
  carregarSelectVagas();
});
document.getElementById("btnConforto").addEventListener("click", () => {
  document.body.classList.remove("alto-contraste");
  document.body.classList.toggle("conforto-visual");
});
document.getElementById("btnContraste").addEventListener("click", () => {
  document.body.classList.remove("conforto-visual");
  document.body.classList.toggle("alto-contraste");
});
carregarSelectVagas();
renderizarVagas();  