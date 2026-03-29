import { useState } from 'react'
import './App.css'

import Anatomia from './components/basico/Anatomia'
import BoasVinda from './components/basico/BoasVindas'
import Contador from './components/padroesdeestado/Contador'

import NomeDinamico from './components/padroesdeestado/NomeDinamico'

import AlterarNome from './components/padroesdeestado/AlterarNome'

import Calcular from './components/Calcular'

function App() {

  return (
    <>
      <div>

        <Anatomia />

        <BoasVinda />

      </div>

      <div>

        <Contador />

      </div>

      <div>

        <AlterarNome />

      </div>

      <div>

        <NomeDinamico />

      </div>

      <div>
        <Calcular />
      </div>

    </>
  )
}

export default App
