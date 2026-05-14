import { useState } from 'react'
import logo from './assets/logo.avif'
import './App.css'
import Listagem from './Listagem.jsx'
import Cadastro from './Cadastro.jsx'

function Login({ onEntrar, onCadastro }) {
  return (
    <main id="login-main">
      <div id='esq'></div>
      <div id='dir'>
        <img src={logo} alt="logo" id='logo' />
        <h1>Fazer login</h1>
        <p>Login</p>
        <input type="text" id='login' />
        <p>Senha</p>
        <input type="password" id='senha' />
        <button onClick={onEntrar}>Entrar</button>
        <a href="#" onClick={(e) => { e.preventDefault(); onCadastro() }}>Criar nova conta</a>
      </div>
    </main>
  )
}

function App() {
  const [tela, setTela] = useState('login')

  if (tela === 'listagem') return <Listagem onSair={() => setTela('login')} />
  if (tela === 'cadastro') return <Cadastro onVoltar={() => setTela('login')} />
  return <Login onEntrar={() => setTela('listagem')} onCadastro={() => setTela('cadastro')} />
}

export default App