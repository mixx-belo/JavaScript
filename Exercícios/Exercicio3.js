const produtos = [
  { id: 1, nome: "Mouse sem fio", categoria: "Periféricos", preco: 89.90, estoque: 15, ativo: true },
  { id: 2, nome: "Teclado mecânico", categoria: "Periféricos", preco: 249.90, estoque: 8, ativo: true },
  { id: 3, nome: "Monitor 24 polegadas", categoria: "Monitores", preco: 799.90, estoque: 5, ativo: true },
  { id: 4, nome: "Cabo HDMI", categoria: "Acessórios", preco: 29.90, estoque: 0, ativo: true },
  { id: 5, nome: "Headset USB", categoria: "Áudio", preco: 159.90, estoque: 12, ativo: true },
  { id: 6, nome: "Webcam HD", categoria: "Periféricos", preco: 189.90, estoque: 0, ativo: false },
  { id: 7, nome: "Monitor 27 polegadas", categoria: "Monitores", preco: 1199.90, estoque: 3, ativo: true },
  { id: 8, nome: "Caixa de som", categoria: "Áudio", preco: 119.90, estoque: 7, ativo: false },
  { id: 9, nome: "Hub USB", categoria: "Acessórios", preco: 69.90, estoque: 20, ativo: true },
  { id: 10, nome: "Mousepad", categoria: "Acessórios", preco: 24.90, estoque: 25, ativo: true }
];

produtosAcessorios = produtos.filter(produto => produto.categoria === "Acessórios");
console.log(produtosAcessorios);

produtos100 = produtos.filter(produto => produto.preco > 100);
console.log(produtos100);

produtosAtivos = produtos.filter(produto => produto.ativo === true && produto.estoque > 0);
console.log(produtosAtivos);

//Exercicio 4
function buscarProdutoPorId(id) {
  return produtos.find(produto => produto.id === id);
}

// Teste com ID 3 (existe)
const produto3 = buscarProdutoPorId(3);
if (produto3) {
  console.log("Produto encontrado:", produto3);
} else {
  console.log("Produto não encontrado");
}

// Teste com ID 99 (não existe)
const produto99 = buscarProdutoPorId(99);
if (produto99) {
  console.log("Produto encontrado:", produto99);
} else {
  console.log("Produto não encontrado");
}

//Exercicio 5
let nomeProdutos = produtos.map(produto => produto.nome);
let resumosProdutos = produtos.map(produto => ({ id: produto.id, nome: produto.nome, preco: produto.preco }));

console.log(resumosProdutos);

//Exercicio 6

let produto2Atualizado = produtos.map(produto => {
  if (produto.id === 2) {
    return { ...produto, preco: 219.90};
  }
  return produto;
});

console.log(produto2Atualizado);