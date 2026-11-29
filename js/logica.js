const produtos = [
    { nome: "Bisturi", categoria: "Tratamento" },
    { nome: "Scalpel", categoria: "Tratamento" },
    { nome: "Equipamento de diagnóstico", categoria: "Diagnóstico" },
    { nome: "Acessório médico", categoria: "Acessório" }
];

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
    let resumo = "Total de produtos: " + dados.length;

    for (const categoria in categorias) {
        resumo += " | " + categoria + ": " + categorias[categoria];
    }

    return resumo;
}

document.getElementById("resultado-resumo").textContent =
    resumirProdutos(produtos);