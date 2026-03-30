import './App.css'

import Anatomia from './components/basico/Anatomia'
import BoasVinda from './components/basico/BoasVindas'

import Calcular from './components/extras/Calcular'

import AlterarNome from './components/padroesdeestado/AlterarNome'
import Contador from './components/padroesdeestado/Contador'
import Listas from './components/padroesdeestado/Listas'
import NomeDinamico from './components/padroesdeestado/NomeDinamico'
import Objetos from './components/padroesdeestado/Objetos'



function App() {

  return (
    <>
      <div>
        <Anatomia />
        <BoasVinda />
      </div>

      <div>
        <Calcular />
      </div>

      <div>
        <div>
          <AlterarNome />
        </div>

        <div>
          <Contador />
        </div>

        <div>
          <Listas />
        </div>

        <div>
          <NomeDinamico />
        </div>

        <div>
          <Objetos />
        </div>

      </div>

    </>
  )
}

export default App
