import { useState } from "react";

function Calcular() {

    const [valorx, setValorx] = useState(0);

    const [valory, setValory] = useState(0);

    const [resultadoa, setresultadoa] = useState(0);

    const [resultadob, setresultadob] = useState(0);

    const [resultadoc, setresultadoc] = useState(0);

    const [resultadod, setresultadod] = useState(0);

    const somar = () => {
        setresultadoa(valorx + valory)
    }

    const subtrair = () => {
        setresultadob(valorx - valory)

    }

    const dividir = () => {
        setresultadoc(valorx / valory)

    }

    const multiplicar = () => {
        setresultadod(valorx * valory)

    }

    const handleChangex = (e) => {
        setValorx(Number(e.target.value))
    }

    const handleChangey = (e) => {
        setValory(Number(e.target.value))
    }

    return (
        <div>

            <input
                type="number"
                placeholder="Escreva o valor X"
                value={valorx}
                onChange={handleChangex}
            />

            <input
                type="number"
                placeholder="Escreva o valor Y"
                value={valory}
                onChange={handleChangey}
            />

            <button onClick={somar} >
                +
            </button>

            <button onClick={subtrair} >
                -
            </button>

            <button onClick={dividir} >
                /
            </button>

            <button onClick={multiplicar} >
                *
            </button>

            <p>Resultado da +: {resultadoa}</p>

            <p>Resultado da -: {resultadob}</p>

            <p>Resultado da /: {resultadoc}</p>

            <p>Resultado da *: {resultadod}</p>


        </div>
    )
}

export default Calcular;