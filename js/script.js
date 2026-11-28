const articles = [
  {
    category: "Programação",
    title: "Lógica de programação: o primeiro passo para criar qualquer coisa",
    lead: "Antes de aprender uma linguagem, vale entender como transformar uma ideia em uma sequência de passos.",
    paragraphs: [
      ["O que é lógica de programação?", "É a capacidade de organizar instruções para resolver um problema. Pense em uma receita: existe uma ordem de etapas e cada uma tem uma função. No código, a ideia é parecida."],
      ["Comece pelo simples", "Você pode treinar criando algoritmos do cotidiano: preparar um lanche, organizar uma mochila ou calcular a média de notas. Descreva cada etapa com clareza."],
      ["Pratique e evolua", "Depois, leve suas ideias para uma linguagem como JavaScript ou Python. Errar faz parte do processo: teste, observe o resultado e ajuste." ]
    ]
  },
  {
    category: "Inteligência Artificial",
    title: "Inteligência artificial: como ela já faz parte do seu dia",
    lead: "A inteligência artificial não está só nos filmes. Ela aparece em ferramentas que usamos para estudar, trabalhar e nos divertir.",
    paragraphs: [
      ["Onde encontramos IA?", "Recomendações de vídeos, filtros de câmera, assistentes virtuais e mapas são alguns exemplos de recursos que podem usar inteligência artificial."],
      ["Como ela funciona?", "De forma simplificada, sistemas de IA analisam dados e identificam padrões para realizar tarefas, gerar sugestões ou reconhecer informações."],
      ["Use com consciência", "A IA pode ajudar muito, mas é importante conferir informações, proteger seus dados e continuar desenvolvendo seu próprio pensamento crítico."]
    ]
  },
  {
    category: "Web",
    title: "HTML e CSS: como nasce a estrutura de um site",
    lead: "Toda página da web precisa de estrutura e apresentação. É aí que HTML e CSS entram em cena.",
    paragraphs: [
      ["HTML: a estrutura", "O HTML organiza o conteúdo da página. Títulos, parágrafos, imagens, links e botões são marcados com elementos HTML."],
      ["CSS: o visual", "O CSS controla cores, fontes, espaçamentos, tamanhos e posicionamento. É ele que transforma uma estrutura simples em uma experiência visual agradável."],
      ["Os dois trabalham juntos", "Quando você separa conteúdo e aparência, fica mais fácil manter e evoluir seu projeto. Comece com uma página pequena e vá adicionando recursos."]
    ]
  },
  {
    category: "Carreira",
    title: "Como montar uma rotina de estudos que funciona de verdade",
    lead: "Uma rotina boa não precisa ser complicada. Ela precisa caber na sua realidade e ser possível de manter.",
    paragraphs: [
      ["Defina um objetivo pequeno", "Em vez de tentar estudar tudo, escolha uma meta clara: aprender uma propriedade CSS ou resolver um exercício de lógica."],
      ["Pratique um pouco sempre", "Sessões curtas e consistentes ajudam a criar o hábito. Reserve um momento, tire distrações do caminho e pratique de verdade."],
      ["Registre sua evolução", "Anote o que aprendeu e o que ainda ficou confuso. Rever seu progresso ajuda a perceber que cada pequeno passo conta."]
    ]
  }
];

const grid = document.getElementById("articleGrid");
const filters = document.querySelectorAll(".filter");
const emptyState = document.getElementById("emptyState");
const modal = document.getElementById("articleModal");
let currentArticle = 0;

// Filtro de categorias
filters.forEach(button => {
  button.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const selected = button.dataset.filter;
    let visible = 0;
    document.querySelectorAll(".article-card").forEach(card => {
      const show = selected === "Todos" || card.dataset.category === selected;
      card.hidden = !show;
      if (show) visible++;
    });
    emptyState.hidden = visible !== 0;
  });
});

// Reações guardadas neste navegador
const reactionButtons = document.querySelectorAll("[data-reaction]");
reactionButtons.forEach(button => {
  const id = button.dataset.reaction;
  const counts = JSON.parse(localStorage.getItem("devlab-reactions") || '{"0":12,"1":8,"2":21,"3":15}');
  const liked = JSON.parse(localStorage.getItem("devlab-liked") || "{}");
  const count = button.querySelector("span");
  count.textContent = counts[id] ?? 0;
  if (liked[id]) button.classList.add("liked");

  button.addEventListener("click", () => toggleReaction(id));
});

function toggleReaction(id) {
  const counts = JSON.parse(localStorage.getItem("devlab-reactions") || '{"0":12,"1":8,"2":21,"3":15}');
  const liked = JSON.parse(localStorage.getItem("devlab-liked") || "{}");
  counts[id] = counts[id] ?? 0;
  if (liked[id]) {
    counts[id] = Math.max(0, counts[id] - 1);
    delete liked[id];
  } else {
    counts[id] += 1;
    liked[id] = true;
  }
  localStorage.setItem("devlab-reactions", JSON.stringify(counts));
  localStorage.setItem("devlab-liked", JSON.stringify(liked));
  document.querySelectorAll(`[data-reaction="${id}"]`).forEach(button => {
    button.querySelector("span").textContent = counts[id];
    button.classList.toggle("liked", Boolean(liked[id]));
    if (button.id === "modalReaction") button.firstChild.textContent = liked[id] ? "♥ Curtido " : "♡ Curtir ";
  });
}

function openArticle(index) {
  currentArticle = index;
  const article = articles[index];
  document.getElementById("modalCategory").textContent = article.category.toUpperCase();
  document.getElementById("modalTitle").textContent = article.title;
  document.getElementById("modalLead").textContent = article.lead;
  document.getElementById("modalContent").innerHTML = article.paragraphs.map(([heading, text]) => `<h3>${heading}</h3><p>${text}</p>`).join("");
  const modalButton = document.getElementById("modalReaction");
  const counts = JSON.parse(localStorage.getItem("devlab-reactions") || '{"0":12,"1":8,"2":21,"3":15}');
  const liked = JSON.parse(localStorage.getItem("devlab-liked") || "{}");
  modalButton.innerHTML = `${liked[index] ? "♥ Curtido" : "♡ Curtir"} <span>${counts[index] ?? 0}</span>`;
  modalButton.classList.toggle("liked", Boolean(liked[index]));
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeArticle() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
document.querySelectorAll("[data-open]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    openArticle(Number(link.dataset.open));
  });
});
document.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", closeArticle));
document.getElementById("modalReaction").addEventListener("click", () => toggleReaction(String(currentArticle)));
document.addEventListener("keydown", event => { if (event.key === "Escape") closeArticle(); });

// Menu responsivo
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("show");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("show");
  menuToggle.setAttribute("aria-expanded", "false");
}));
