import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { FaRibbon } from 'react-icons/fa'
import { getUsuarioByEmail } from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import '../Cadastro/auth.css'

export default function Login() {
  const [form, setForm] = useState({ email: '', senha: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const successMsg = location.state?.success
  const from = location.state?.from || '/'

  const validate = () => {
    const e = {}
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'E-mail inválido'
    if (!form.senha) e.senha = 'Senha é obrigatória'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      const { data: usuarios } = await getUsuarioByEmail(form.email)
      const usuario = usuarios.find(u => u.email === form.email)
      if (!usuario || usuario.senha !== form.senha) {
        setErrors({ geral: 'E-mail ou senha incorretos' })
        setLoading(false)
        return
      }
      if (usuario.dataNascimento) {
        const hoje = new Date()
        const nasc = new Date(usuario.dataNascimento)
        const idade = hoje.getFullYear() - nasc.getFullYear() - (hoje < new Date(hoje.getFullYear(), nasc.getMonth(), nasc.getDate()) ? 1 : 0)
        if (idade < 18) {
          setErrors({ geral: 'Acesso restrito a maiores de 18 anos' })
          setLoading(false)
          return
        }
      }
      login(usuario)
      navigate(from)
    } catch {
      setErrors({ geral: 'Erro ao conectar. Verifique se o servidor está rodando.' })
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '', geral: '' })
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <FaRibbon className="ribbon-icon" />
          <h1>Bem-vinda de volta</h1>
          <p>Acesse sua conta BC Awareness</p>
        </div>

        {successMsg && <div className="alert alert-success">{successMsg}</div>}
        {errors.geral && <div className="alert alert-error">{errors.geral}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
          <label>E-mail</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="seu@email.com" />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>

          <div className="form-group">
          <label>Senha</label>
            <input name="senha" type="password" value={form.senha} onChange={handleChange} placeholder="Sua senha" />
            {errors.senha && <span className="error">{errors.senha}</span>}
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <div className="auth-footer">
          <Link to="/recuperar-senha" style={{ display: 'block', marginBottom: '0.5rem' }}>Esqueci minha senha</Link>
          Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
        </div>
      </div>
    </div>
  )
}
