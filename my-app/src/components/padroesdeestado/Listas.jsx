import { useState } from "react";

function GerenciadorDeListas() {
    const [itemDigitado, setItemDigitado] = useState({ texto: "" });

    const [lista, setLista] = useState([]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setItemDigitado({ ...itemDigitado, [name]: value });
    };

    const adicionarNaLista = () => {
        if (itemDigitado.texto.trim() === "") return; 

        setLista([...lista, itemDigitado.texto]);

        setItemDigitado({ texto: "" });
    };

    // 5. Função para REMOVER da lista
    const removerDaLista = (indexParaRemover) => {

        const novaLista = lista.filter((_, index) => index !== indexParaRemover);
        setLista(novaLista);
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>Minha Lista de Tarefas</h1>

            <input
                name="texto"
                type="text"
                placeholder="Digite uma tarefa..."
                value={itemDigitado.texto}
                onChange={handleChange}
            />
            <button onClick={adicionarNaLista}>Adicionar</button>

            <ul>
                {lista.map((item, index) => (
                    <li key={index} style={{ marginBottom: '10px' }}>
                        {item} 
                        <button 
                            onClick={() => removerDaLista(index)} 
                            style={{ marginLeft: '10px', color: 'red' }}
                        >
                            Apagar
                        </button>
                    </li>
                ))}
            </ul>

            <p><strong>Total de itens:</strong> {lista.length}</p>
            
        </div>
    );
}

export default GerenciadorDeListas;