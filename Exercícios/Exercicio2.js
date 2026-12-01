let cliente = {
    id: 1,
    nome: "Carlos Oliveira",
    endereco: {
        rua: "Rua das Flores",
        numero: 123,
        bairro: "Centro",
        cidade: "Rio de Janeiro",
        estado: "RJ",
        cep: "01001-000"
    },
    interesses: ["Tecnologia", "Esportes", "Música"]
}

console.log(cliente.endereco.cidade)

console.log(cliente.interesses[0])

let clienteAtualizado = {
    ...cliente,
    endereco: {
        cidade: "Belford Roxo",
    }
}

console.log(clienteAtualizado.endereco.cidade)

cliente.interesses.forEach((interesse) => {
    console.log(interesse)
})