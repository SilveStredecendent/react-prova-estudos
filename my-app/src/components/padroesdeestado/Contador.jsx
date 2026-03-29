import { useState } from "react";

function Contador() {

    const [contador, setContador] = useState(0);

    const incrementar = () => {
        setContador(contador + 1);
    };

    const decrementar = () => {
        setContador(contador - 1)
    }

    return (
        <div>
            <p>Contagem: {contador}</p>
            <button onClick={incrementar}>
                (+)
            </button>
            <button onClick={decrementar}>
                (-)
            </button>
        </div>
    )
}

export default Contador;