import { useState, useEffect } from "react";

export default function ListaGithub() {
    const [usuarios, setUsuarios] = useState([]);

    async function buscarUsuarios() {
        const resposta = await fetch("https://api.github.com/users");
        const dados = await resposta.json();
        setUsuarios(dados);
    }

    useEffect(() => {
        buscarUsuarios();
    }, []);

    return (
        <div style={{ padding: "20px" }}>
            <h2>Usuários do GitHub</h2>
            <ul style={{ listStyle: "none", padding: 0 }}>
                {usuarios.map(usuario => (
                    <li key={usuario.id} style={{ marginBottom: "16px" }}>
                        <img
                            src={usuario.avatar_url}
                            alt={usuario.login}
                            width="60"
                            style={{ borderRadius: "50%", verticalAlign: "middle", marginRight: "12px" }}
                        />
                        {usuario.login}
                    </li>
                ))}
            </ul>
        </div>
    );
}