import logo from './assets/logo.avif'
import './Cadastro.css'

export default function Cadastro({ onVoltar }) {
  return (
    <main id="login-main">
      <div id='esq'></div>
      <div id='dir'>
        <img src={logo} alt="logo" id='logo' />
        <h1>Criar conta</h1>
        <p>Nome completo</p>
        <input type="text" id='nome' />
        <p>E-mail</p>
        <input type="text" id='email' />
        <p>Senha</p>
        <input type="password" id='senha-cad' />
        <p>Confirmar senha</p>
        <input type="password" id='confirmar-senha' />
        <button onClick={onVoltar}>Cadastrar</button>
        <a href="#" onClick={(e) => { e.preventDefault(); onVoltar() }}>Já tenho uma conta</a>
      </div>
    </main>
  )
}