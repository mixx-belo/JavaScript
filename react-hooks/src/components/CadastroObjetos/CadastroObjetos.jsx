import { useState } from 'react'
import './CadastroObjetos.css'

function CadastroObjetos() {
    const [nome, setNome] = useState("")
    const [quantidade, setQuantidade] = useState("")
    const [itens, setItens] = useState([])
    const [idEdicao, setIdEdicao] = useState(null)

    function cadastrar() {
        const novoItem = {
            id: crypto.randomUUID(),
            nome: nome.trim(),
            quantidade: Number(quantidade)
        }

        setItens(anteriores => [...anteriores, novoItem])
    }

    function habilitarEdicao(item) {
        setNome(item.nome)
        setQuantidade(String(item.quantidade))
        setIdEdicao(item.id)
    }

    function editar() {
        setItens(anteriores => anteriores.map(item => item.id === idEdicao ? {
            ...item, nome: nome.trim(), quantidade: Number(quantidade)
        } : item))
    }

    function remover(id) {
        setItens(anteriores => anteriores.filter(item => item.id !== id))

        if (id === idEdicao) {
            limpar()
        }
    }

    function limpar() {
        setNome("")
        setQuantidade("")
        setIdEdicao(null)
    }

    function salvar() {
        if (nome.trim() === "" || quantidade === "") {
            return
        }

        if (!Number.isInteger(Number(quantidade)) || Number(quantidade) < 0) {
            return
        }

        if (idEdicao === null) {
            cadastrar()
        } else {
            editar()
        }

        limpar()
    }

    return (
        <section className="estoque">
            <h1>Controle de estoque</h1>

            <div className="formulario">
                <input
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Nome do item"
                />

                <input
                    type="number"
                    value={quantidade}
                    onChange={(e) => setQuantidade(e.target.value)}
                    placeholder="Quantidade em estoque"
                />

                <button className="btn btn-salvar" onClick={salvar}>Salvar</button>

                {idEdicao !== null && (
                    <button className="btn btn-cancelar" onClick={limpar}>Cancelar edição</button>
                )}
            </div>

            <ul className="lista">
                {itens.map(item => (
                    <li key={item.id}>
                        <span className="item-info">
                            {item.nome} <small>Estoque: {item.quantidade}</small>
                        </span>
                        <div className="acoes">
                            <button className="btn btn-editar" onClick={() => habilitarEdicao(item)}>Editar</button>
                            <button className="btn btn-remover" onClick={() => remover(item.id)}>Remover</button>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default CadastroObjetos