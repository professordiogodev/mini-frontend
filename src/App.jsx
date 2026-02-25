import { useState } from 'react'
import './App.css'

function App() {

  const [count, setCount] = useState(0)

  const handleClick = () => {
    setCount(count + 1)
  }

  return (
    <>
      <div>

        <h1>Página Desenvolvida pelo Diogo</h1>
        <button>Novo botão</button>
        <button onClick={handleClick}>Mais um outro botão: { count }</button>
        <footer>Tokio School 2026</footer>

      </div>
    </>
  )
}

export default App
