const receitas = [
  {
    id: "cheesecake",
    titulo: "Cheesecake com geleia de frutas vermelhas",
    categoria: "Tortas",
    tempo: "1h 20min + geladeira",
    porcoes: 8,
    popularidade: 10,
    descricao: "Uma sobremesa cremosa com base crocante e cobertura de frutas vermelhas.",
    imagem: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85",
    ingredientes: [
      { nome: "Biscoito maisena", quantidade: 200, unidade: "g" },
      { nome: "Manteiga derretida", quantidade: 100, unidade: "g" },
      { nome: "Cream cheese", quantidade: 600, unidade: "g" },
      { nome: "Açúcar", quantidade: 1, unidade: "xícara" },
      { nome: "Creme de leite", quantidade: 1, unidade: "caixinha" },
      { nome: "Geleia de frutas vermelhas", quantidade: 200, unidade: "g" }
    ],
    passos: [
      {
        titulo: "Prepare a base",
        texto: "Triture os biscoitos e misture com a manteiga derretida. Espalhe no fundo de uma forma.",
        imagem: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80"
      },
      {
        titulo: "Faça o creme",
        texto: "Misture o cream cheese, o açúcar e o creme de leite até formar um creme homogêneo.",
        imagem: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80"
      },
      {
        titulo: "Monte e gele",
        texto: "Coloque o creme sobre a base e leve à geladeira por pelo menos 4 horas.",
        imagem: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80"
      },
      {
        titulo: "Finalize",
        texto: "Espalhe a geleia por cima antes de servir.",
        imagem: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    id: "paezinhos",
    titulo: "Pãezinhos caseiros fofinhos",
    categoria: "Pães",
    tempo: "2 horas",
    porcoes: 12,
    popularidade: 9,
    descricao: "Pãezinhos macios e douradinhos, perfeitos para o café da manhã.",
    imagem: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85",
    ingredientes: [
      { nome: "Farinha de trigo", quantidade: 500, unidade: "g" },
      { nome: "Leite morno", quantidade: 1, unidade: "xícara" },
      { nome: "Fermento biológico seco", quantidade: 10, unidade: "g" },
      { nome: "Açúcar", quantidade: 3, unidade: "colheres de sopa" },
      { nome: "Manteiga", quantidade: 2, unidade: "colheres de sopa" },
      { nome: "Ovo", quantidade: 1, unidade: "unidade" },
      { nome: "Sal", quantidade: 1, unidade: "colher de chá" }
    ],
    passos: [
      {
        titulo: "Ative o fermento",
        texto: "Misture o leite morno, o fermento e o açúcar. Aguarde alguns minutos.",
        imagem: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80"
      },
      {
        titulo: "Prepare a massa",
        texto: "Acrescente o ovo, a manteiga, o sal e a farinha aos poucos. Misture até formar uma massa.",
        imagem: "https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=800&q=80"
      },
      {
        titulo: "Deixe crescer",
        texto: "Sove a massa até ficar macia. Cubra e deixe descansar até dobrar de tamanho.",
        imagem: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=800&q=80"
      },
      {
        titulo: "Asse",
        texto: "Modele os pãezinhos, coloque em uma assadeira e asse em forno preaquecido a 180 °C até dourar.",
        imagem: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    id: "massa-fresca",
    titulo: "Massa fresca feita à mão",
    categoria: "Massas",
    tempo: "50 minutos",
    porcoes: 4,
    popularidade: 8,
    descricao: "Uma massa artesanal simples para acompanhar seu molho favorito.",
    imagem: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=85",
    ingredientes: [
      { nome: "Farinha de trigo", quantidade: 300, unidade: "g" },
      { nome: "Ovos", quantidade: 3, unidade: "unidades" },
      { nome: "Sal", quantidade: 1, unidade: "pitada" },
      { nome: "Azeite", quantidade: 1, unidade: "colher de sopa" }
    ],
    passos: [
      {
        titulo: "Faça a mistura",
        texto: "Coloque a farinha sobre uma superfície limpa, abra um espaço no centro e adicione os ovos, o sal e o azeite.",
        imagem: "https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=800&q=80"
      },
      {
        titulo: "Sove a massa",
        texto: "Misture e sove até obter uma massa lisa. Se necessário, ajuste com um pouquinho de farinha.",
        imagem: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80"
      },
      {
        titulo: "Abra e corte",
        texto: "Deixe descansar por 20 minutos. Abra a massa com um rolo e corte no formato desejado.",
        imagem: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=800&q=80"
      },
      {
        titulo: "Cozinhe",
        texto: "Cozinhe em água fervente com sal até ficar macia. O tempo depende da espessura da massa.",
        imagem: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    id: "molho-tomate",
    titulo: "Molho de tomate caseiro",
    categoria: "Molhos",
    tempo: "35 minutos",
    porcoes: 4,
    popularidade: 7,
    descricao: "Molho simples, aromático e cheio de sabor para massas e outros pratos.",
    imagem: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85",
    ingredientes: [
      { nome: "Tomates maduros", quantidade: 6, unidade: "unidades" },
      { nome: "Cebola", quantidade: 1, unidade: "unidade" },
      { nome: "Alho", quantidade: 2, unidade: "dentes" },
      { nome: "Azeite", quantidade: 2, unidade: "colheres de sopa" },
      { nome: "Sal", quantidade: 1, unidade: "a gosto" },
      { nome: "Manjericão", quantidade: 1, unidade: "punhado" }
    ],
    passos: [
      {
        titulo: "Prepare os ingredientes",
        texto: "Lave os tomates e pique a cebola e o alho.",
        imagem: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=800&q=80"
      },
      {
        titulo: "Refogue",
        texto: "Aqueça o azeite e refogue a cebola e o alho até ficarem macios.",
        imagem: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80"
      },
      {
        titulo: "Cozinhe o molho",
        texto: "Acrescente os tomates e o sal. Cozinhe em fogo baixo até os tomates desmancharem.",
        imagem: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80"
      }
      {
        titulo: "Finalize",
        texto: "Acrescente o manjericão e ajuste o tempero antes de servir.",
        imagem: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    id: "torta-morango",
    titulo: "Torta de morango",
    categoria: "Tortas",
    tempo: "1 hora + geladeira",
    porcoes: 8,
    popularidade: 9,
    descricao: "Torta delicada com creme suave e morangos fresquinhos.",
    imagem: "sitereceitas/bolo-morango.png.jpeg",
    ingredientes: [
      { nome: "Farinha de trigo", quantidade: 2, unidade: "xícaras" },
      { nome: "Manteiga", quantidade: 100, unidade: "g" },
      { nome: "Açúcar", quantidade: 0.5, unidade: "xícara" },
      { nome: "Leite", quantidade: 500, unidade: "ml" },
      { nome: "Amido de milho", quantidade: 2, unidade: "colheres de sopa" },
      { nome: "Morangos", quantidade: 300, unidade: "g" }
    ],
    passos: [
      {
        titulo: "Prepare a massa",
        texto: "Misture a farinha, a manteiga e o açúcar até formar uma massa. Forre uma forma.",
        imagem: "sitereceitas/preparo2.png.jpeg"
      ],
      {
        titulo: "Asse a base",
        texto: "Asse em forno preaquecido a 180 °C até ficar levemente dourada. Deixe esfriar.",
        imagem: "sitereceitas/preparo1.png.jpeg"
      },
      {
        titulo: "Faça o creme",
        texto: "Misture o leite, o amido e o açúcar em uma panela. Mexa em fogo baixo até engrossar.",
        imagem: "sitereceitas/preparo3.png.jpeg"
      
      {
        titulo: "Monte a torta",
        texto: "Coloque o creme frio sobre a massa e distribua os morangos por cima. Leve à geladeira.",
        imagem: "sitereceitas/bolo-morango.png.jpeg"
      }
    ]
  }
];

const CHAVE_FAVORITOS = "receitasFavoritas";
const CHAVE_VISITAS = "receitasVisitas";
const CHAVE_SUGESTOES = "receitasSugestoes";

const elemento = (seletor) => document.querySelector(seletor);

function lerStorage(chave, padrao) {
  try {
    return JSON.parse(localStorage.getItem(chave)) ?? padrao;
  } catch {
    return padrao;
  }
}

function salvarStorage(chave, valor) {
  localStorage.setItem(chave, JSON.stringify(valor));
}

function escaparHTML(valor) {
  return String(valor).replace(/[&<>"']/g, caractere => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[caractere]);
}

function normalizar(texto) {
  return String(texto)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

let categoriaAtual = "Todas";
let buscaAtual = "";

function criarCartao(receita) {
  return `
    <article class="cartao-receita">
      <div class="cartao-imagem">
        <img src="${escaparHTML(receita.imagem)}"
          alt="${escaparHTML(receita.titulo)}" loading="lazy">
        <span class="cartao-categoria">${escaparHTML(receita.categoria)}</span>
      </div>
      <div class="cartao-conteudo">
        <h3>${escaparHTML(receita.titulo)}</h3>
        <p>${escaparHTML(receita.descricao)}</p>
        <div class="cartao-info">◷ ${escaparHTML(receita.tempo)} · ${receita.porcoes} porções</div>
        <button class="cartao-botao" data-abrir="${escaparHTML(receita.id)}">
          Ver receita
        </button>
      </div>
    </article>
  `;
}

function combinarBusca(receita, termo) {
  const texto = [
    receita.titulo,
    receita.categoria,
    receita.descricao,
    ...receita.ingredientes.map(item => item.nome)
  ].join(" ");

  return normalizar(texto).includes(normalizar(termo));
}

function renderizarReceitas() {
  const lista = elemento("#listaReceitas");
  const semResultados = elemento("#semResultados");
  if (!lista) return;

  const filtradas = receitas.filter(receita => {
    const categoriaCombina =
      categoriaAtual === "Todas" || receita.categoria === categoriaAtual;
    const buscaCombina = !buscaAtual || combinarBusca(receita, buscaAtual);
    return categoriaCombina && buscaCombina;
  });

  lista.innerHTML = filtradas.map(criarCartao).join("");

  if (semResultados) {
    semResultados.hidden = filtradas.length > 0;
  }

  const resultado = elemento("#resultadoBusca");
  if (resultado && buscaAtual) {
    resultado.textContent = `${filtradas.length} receita(s) encontrada(s).`;
  } else if (resultado) {
    resultado.textContent = "";
  }
}

function renderizarPopulares() {
  const lista = elemento("#listaPopulares");
  if (!lista) return;

  const visitas = lerStorage(CHAVE_VISITAS, {});

  const populares = [...receitas]
    .sort((a, b) => {
      const pontuacaoA = a.popularidade + (visitas[a.id] || 0);
      const pontuacaoB = b.popularidade + (visitas[b.id] || 0);
      return pontuacaoB - pontuacaoA;
    })
    .slice(0, 3);

  lista.innerHTML = populares.map(criarCartao).join("");
}

function formatarQuantidade(valor) {
  if (!Number.isFinite(valor)) return String(valor);

  const inteiro = Math.floor(valor);
  const decimal = valor - inteiro;

  const fracoes = [
    [1 / 4, "¼"],
    [1 / 3, "⅓"],
    [1 / 2, "½"],
    [2 / 3, "⅔"],
    [3 / 4, "¾"]
  ];

  const fracao = fracoes.find(([numero]) =>
    Math.abs(decimal - numero) < 0.035
  );

  if (fracao) {
    return (inteiro ? inteiro + " " : "") + fracao[1];
  }

  return Number(valor.toFixed(2)).toString();
}

function abrirReceita(id) {
  const receita = receitas.find(item => item.id === id);
  const modal = elemento("#modalReceita");
  const conteudo = elemento("#conteudoModal");

  if (!receita || !modal || !conteudo) return;

  const visitas = lerStorage(CHAVE_VISITAS, {});
  visitas[id] = (visitas[id] || 0) + 1;
  salvarStorage(CHAVE_VISITAS, visitas);

  const favoritos = lerStorage(CHAVE_FAVORITOS, []);
  const favorita = favoritos.includes(id);

  conteudo.innerHTML = `
    <div class="modal-capa">
      <img src="${escaparHTML(receita.imagem)}"
        alt="${escaparHTML(receita.titulo)}">
    </div>

    <div class="modal-corpo">
      <span class="sobretitulo">${escaparHTML(receita.categoria)}</span>
      <h2>${escaparHTML(receita.titulo)}</h2>
      <p>${escaparHTML(receita.descricao)}</p>
      <p class="modal-meta">◷ ${escaparHTML(receita.tempo)} · ${receita.porcoes} porções</p>

      <button class="botao-favorito ${favorita ? "marcado" : ""}"
        id="botaoFavorito" data-id="${escaparHTML(id)}">
        ${favorita ? "♥ Salvo nos favoritos" : "♡ Adicionar aos favoritos"}
      </button>

      <h3>Ingredientes</h3>

      <div class="controle-porcoes">
        <label for="quantidadePorcoes">Quantidade de porções:</label>
        <select id="quantidadePorcoes">
          ${[2, 4, 6, 8, 10, 12, 16].map(qtd =>
            `<option value="${qtd}" ${qtd === receita.porcoes ? "selected" : ""}>${qtd}</option>`
          ).join("")}
        </select>
      </div>

      <ul class="lista-ingredientes" id="listaIngredientes"></ul>

      <h3>Modo de preparo</h3>

      ${receita.passos.map((passo, indice) => `
        <div class="etapa">
          <h4>Etapa ${indice + 1} — ${escaparHTML(passo.titulo)}</h4>
          <img src="${escaparHTML(passo.imagem)}"
            alt="${escaparHTML(passo.titulo)}" loading="lazy">
          <p>${escaparHTML(passo.texto)}</p>
        </div>
      `).join("")}
    </div>
  `;

  function atualizarIngredientes() {
    const porcoes = Number(elemento("#quantidadePorcoes").value);
    const lista = elemento("#listaIngredientes");

    lista.innerHTML = receita.ingredientes.map((item, indice) => {
      const quantidade = item.quantidade * porcoes / receita.porcoes;
      const unidade = item.unidade;
      const textoQuantidade = formatarQuantidade(quantidade);

      return `
        <li>
          <label>
            <input type="checkbox">
            <span>${textoQuantidade} ${escaparHTML(unidade)} de ${escaparHTML(item.nome)}</span>
          </label>
        </li>
      `;
    }).join("");
  }

  atualizarIngredientes();
  elemento("#quantidadePorcoes").addEventListener("change", atualizarIngredientes);

  elemento("#botaoFavorito").addEventListener("click", () => {
    const atuais = lerStorage(CHAVE_FAVORITOS, []);
    const jaSalva = atuais.includes(id);
    const novos = jaSalva
      ? atuais.filter(item => item !== id)
      : [...atuais, id];

    salvarStorage(CHAVE_FAVORITOS, novos);

    const botao = elemento("#botaoFavorito");
    botao.classList.toggle("marcado", !jaSalva);
    botao.textContent = jaSalva
      ? "♡ Adicionar aos favoritos"
      : "♥ Salvo nos favoritos";
  });

  if (!modal.open) modal.showModal();
  renderizarPopulares();
}

function configurarBusca() {
  const campo = elemento("#campoBusca");
  const formulario = elemento("#formBusca");

  if (!campo || !formulario) return;

  campo.addEventListener("input", () => {
    buscaAtual = campo.value.trim();
    renderizarReceitas();
  });

  formulario.addEventListener("submit", evento => {
    evento.preventDefault();
    buscaAtual = campo.value.trim();
    renderizarReceitas();
    elemento("#receitas").scrollIntoView({ behavior: "smooth" });
  });
}

function configurarCategorias() {
  const categorias = elemento("#categorias");
  if (!categorias) return;

  categorias.addEventListener("click", evento => {
    const botao = evento.target.closest("[data-categoria]");
    if (!botao) return;

    categoriaAtual = botao.dataset.categoria;

    categorias.querySelectorAll(".categoria").forEach(item => {
      item.classList.toggle("ativa", item === botao);
    });

    renderizarReceitas();
  });
}

function configurarAberturaReceitas() {
  document.addEventListener("click", evento => {
    const botao = evento.target.closest("[data-abrir]");
    if (botao) abrirReceita(botao.dataset.abrir);
  });
}

function configurarModal() {
  const modal = elemento("#modalReceita");
  const fechar = elemento("#fecharModal");

  if (!modal || !fechar) return;

  fechar.addEventListener("click", () => modal.close());

  modal.addEventListener("click", evento => {
    if (evento.target === modal) modal.close();
  });
}

function configurarMenu() {
  const botao = elemento("#menuMobile");
  const navegacao = elemento("#navegacao");

  if (!botao || !navegacao) return;

  botao.addEventListener("click", () => {
    const aberto = navegacao.classList.toggle("aberta");
    botao.setAttribute("aria-expanded", String(aberto));
    botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    botao.textContent = aberto ? "×" : "☰";
  });

  navegacao.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navegacao.classList.remove("aberta");
      botao.setAttribute("aria-expanded", "false");
      botao.setAttribute("aria-label", "Abrir menu");
      botao.textContent = "☰";
    });
  });
}

function configurarSugestoes() {
  const formulario = elemento("#formSugestao");
  const mensagem = elemento("#mensagemSugestao");

  if (!formulario || !mensagem) return;

  formulario.addEventListener("submit", evento => {
    evento.preventDefault();

    const nome = elemento("#nomeSugestao").value.trim();
    const receita = elemento("#receitaSugestao").value.trim();
    const detalhes = elemento("#detalheSugestao").value.trim();

    if (!nome || !receita || !detalhes) {
      mensagem.textContent = "Preencha todos os campos antes de enviar.";
      mensagem.className = "erro";
      return;
    }

    const sugestoes = lerStorage(CHAVE_SUGESTOES, []);

    sugestoes.push({
      nome,
      receita,
      detalhes,
      data: new Date().toISOString()
    });

    salvarStorage(CHAVE_SUGESTOES, sugestoes);

    mensagem.textContent = "Sua sugestão foi salva neste navegador. Obrigado por compartilhar!";
    mensagem.className = "sucesso";

    formulario.reset();
  });
}

function iniciarSite() {
  const ano = elemento("#anoAtual");
  if (ano) ano.textContent = new Date().getFullYear();

  renderizarReceitas();
  renderizarPopulares();

  configurarBusca();
  configurarCategorias();
  configurarAberturaReceitas();
  configurarModal();
  configurarMenu();
  configurarSugestoes();
}

iniciarSite();
