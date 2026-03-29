import { useState } from "react";

function NomeDinamico() {

    const [nome, setNome] = useState("");

    const handleChange = (e) => setNome(e.target.value)

    return (
        <div>

            <input value={nome} onChange={handleChange} />
            <h1>O nome digitado é: <strong>{nome}</strong></h1>

        </div>


    )
}

export default NomeDinamico;