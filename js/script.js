
/*
Tema: Catálogo de produtos médicos e cirúrgicos.
Entrada: Lista de produtos, pesquisa e seleção de categoria.
Processamento: Classificar, filtrar, calcular e organizar os produtos.
Saída: Gráfico, lista de produtos e resumo atualizado na página.
*/

const botaoMenu = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");
const botaoDropdown = document.querySelector(".dropdown-toggle");
const submenu = document.querySelector(".submenu");

if (botaoMenu && menu) {
    botaoMenu.addEventListener("click", function () {
        const aberto = menu.classList.toggle("aberto");
        botaoMenu.setAttribute("aria-expanded", aberto);
    });
}

if (botaoDropdown && submenu) {
    botaoDropdown.addEventListener("click", function () {
        submenu.hidden = !submenu.hidden;
        botaoDropdown.setAttribute("aria-expanded", !submenu.hidden);
    });
}

const canvas = document.getElementById("graficoProdutos");

if (canvas) {
    const contexto = canvas.getContext("2d");

    const categoriasGrafico = [
        { nome: "Diagnóstico", quantidade: 8 },
        { nome: "Tratamento", quantidade: 5 },
        { nome: "Acessórios", quantidade: 3 }
    ];

    let progresso = 0;

    if (contexto) {
        function animarGrafico() {
            contexto.clearRect(0, 0, canvas.width, canvas.height);

            contexto.font = "bold 22px Arial";
            contexto.fillStyle = "#1677A8";
            contexto.fillText("Produtos por categoria", 30, 35);

            categoriasGrafico.forEach(function (categoria, indice) {
                const y = 80 + indice * 85;

                contexto.font = "16px Arial";
                contexto.fillStyle = "#333333";
                contexto.fillText(categoria.nome, 30, y);

                const larguraBarra = categoria.quantidade * 40 * progresso;

                contexto.fillStyle = "#1677A8";
                contexto.fillRect(180, y - 20, larguraBarra, 30);

                contexto.fillStyle = "#333333";
                contexto.fillText(categoria.quantidade + " produtos", 515, y);
            });

            progresso += 0.02;

            if (progresso < 1) {
                requestAnimationFrame(animarGrafico);
            }
        }

        animarGrafico();
    }
}

const produtos = [
    {
        id: 1,
        nome: "Bisturi",
        categoria: "Tratamento",
        preco: "3500",
        estoque: 8
    },
    {
        id: 2,
        nome: "Scalpel",
        categoria: "Tratamento",
        preco: "2800",
        estoque: 5
    },
    {
        id: 3,
        nome: "Equipamento de diagnóstico",
        categoria: "Diagnóstico",
        preco: "4200",
        estoque: 3
    },
    {
        id: 4,
        nome: "Acessório médico",
        categoria: "Acessórios",
        preco: "450",
        estoque: 12
    },
    {
        id: 5,
        nome: "Monitor cardíaco",
        categoria: "Diagnóstico",
        preco: "5200",
        estoque: 2
    },
    {
        id: 6,
        nome: "Bomba de infusão",
        categoria: "Tratamento",
        preco: "3100",
        estoque: 6
    }
];

function classificarEstoque(quantidade) {
    if (quantidade >= 8) {
        return "Estoque alto";
    } else if (quantidade >= 4) {
        return "Estoque médio";
    } else {
        return "Estoque baixo";
    }
}

function formatarCategoria(categoria) {
    switch (categoria) {
        case "Diagnóstico":
            return "Equipamento de diagnóstico";
        case "Tratamento":
            return "Equipamento de tratamento";
        case "Acessórios":
            return "Acessório médico";
        default:
            return "Outra categoria";
    }
}

function classificarProdutos(dados) {
    const categorias = {};

    for (const produto of dados) {
        const categoria = produto.categoria;

        categorias[categoria] = (categorias[categoria] || 0) + 1;
    }

    return categorias;
}

function resumirProdutos(dados) {
    const categorias = classificarProdutos(dados);
    const valorTotal = dados.reduce(function (total, produto) {
        return total + Number(produto.preco);
    }, 0);

    let quantidadeEstoqueBaixo = 0;
    let indice = 0;

    while (indice < dados.length) {
        if (dados[indice].estoque < 4) {
            quantidadeEstoqueBaixo++;
        }

        indice++;
    }

    let resumo = "Total de produtos: " + dados.length;

    for (const categoria in categorias) {
        resumo += " | " + categoria + ": " + categorias[categoria];
    }

    resumo += " | Valor total: R$ " + valorTotal.toLocaleString("pt-BR");
    resumo += " | Produtos com estoque baixo: " + quantidadeEstoqueBaixo;

    return resumo;
}

const listaProdutos = document.getElementById("lista-produtos");
const campoBusca = document.getElementById("busca-produtos");
const filtroCategoria = document.getElementById("filtro-categoria");
const resultadoResumo = document.getElementById("resultado-resumo");

function exibirProdutos(dados) {
    if (!listaProdutos) {
        return;
    }

    listaProdutos.textContent = "";

    const produtosFormatados = dados.map(function (produto) {
        return {
            ...produto,
            categoriaFormatada: formatarCategoria(produto.categoria),
            classificacao: classificarEstoque(produto.estoque)
        };
    });

    produtosFormatados.forEach(function (produto) {
        const item = document.createElement("li");
        const titulo = document.createElement("h3");
        const categoria = document.createElement("p");
        const preco = document.createElement("p");
        const botao = document.createElement("button");
        const detalhes = document.createElement("p");

        item.classList.add("produto-item");
        titulo.textContent = produto.nome;
        categoria.textContent = produto.categoriaFormatada;
        preco.textContent = "Preço: R$ " + Number(produto.preco).toLocaleString("pt-BR");

        botao.textContent = "Ver detalhes";
        botao.type = "button";
        botao.dataset.id = produto.id;
        botao.dataset.acao = "detalhes";
        botao.setAttribute("aria-expanded", "false");

        detalhes.textContent =
            "Estoque: " + produto.estoque + " unidades. " + produto.classificacao;
        detalhes.classList.add("produto-detalhes");
        detalhes.hidden = true;

        item.appendChild(titulo);
        item.appendChild(categoria);
        item.appendChild(preco);
        item.appendChild(botao);
        item.appendChild(detalhes);

        listaProdutos.appendChild(item);
    });
}

function atualizarCatalogo() {
    const textoBusca = campoBusca ? campoBusca.value.toLowerCase() : "";
    const categoriaSelecionada = filtroCategoria ? filtroCategoria.value : "Todas";

    const produtosFiltrados = produtos.filter(function (produto) {
        const correspondeNome = produto.nome.toLowerCase().includes(textoBusca);
        const correspondeCategoria =
            categoriaSelecionada === "Todas" ||
            produto.categoria === categoriaSelecionada;

        return correspondeNome && correspondeCategoria;
    });

    exibirProdutos(produtosFiltrados);

    if (resultadoResumo) {
        resultadoResumo.textContent = resumirProdutos(produtosFiltrados);
    }
}

if (campoBusca) {
    campoBusca.addEventListener("input", atualizarCatalogo);
}

if (filtroCategoria) {
    filtroCategoria.addEventListener("change", atualizarCatalogo);
}


if (listaProdutos) {
    listaProdutos.addEventListener("click", function (evento) {
        const botao = evento.target.closest("button[data-acao='detalhes']");

        if (!botao || !listaProdutos.contains(botao)) {
            return;
        }

        const detalhes = botao.nextElementSibling;
        const aberto = botao.getAttribute("aria-expanded") === "true";

        detalhes.hidden = aberto;
        botao.setAttribute("aria-expanded", !aberto);
        botao.textContent = aberto ? "Ver detalhes" : "Ocultar detalhes";
    });
}

atualizarCatalogo();
