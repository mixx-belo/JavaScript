let produto = {
    id: 101,
    nome: "Teclado",
    preco: 150,
    estoque: 8,
    categoria: "Periféricos"
}

console.log((produto.preco * produto.estoque).toFixed(2));

console.log(produto.nome + " - R$" + produto.preco.toFixed(2) + " - " + produto.categoria);

const produtoAtualizado = {
    ...produto,
    estoque: 6
}

if (produtoAtualizado.estoque > 0) {
    console.log("Produto disponível.");
} else {
    console.log("Produto indisponível.");
}
