import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaRibbon } from 'react-icons/fa'
import { createUsuario, getUsuarioByEmail } from '../../services/api'
import './auth.css'

const initialForm = {
  nome: '', email: '', senha: '', telefone: '', dataNascimento: ''
}

export default function Cadastro() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')
  const navigate = useNavigate()

  const hoje = new Date()
  const maxData = new Date(hoje.getFullYear() - 18, hoje.getMonth(), hoje.getDate()).toISOString().split('T')[0]

  const validate = () => {
    const e = {}
    if (!form.nome.trim() || form.nome.trim().length < 3) e.nome = 'Nome deve ter ao menos 3 caracteres'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'E-mail inválido'
    if (!form.senha || form.senha.length < 6) e.senha = 'Senha deve ter ao menos 6 caracteres'
    if (!form.telefone.trim()) e.telefone = 'Telefone é obrigatório'
    if (!form.dataNascimento) {
      e.dataNascimento = 'Data de nascimento é obrigatória'
    } else if (form.dataNascimento > maxData) {
      e.dataNascimento = 'Você deve ter ao menos 18 anos para se cadastrar'
    }
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    setApiError('')
    try {
      const { data: existentes } = await getUsuarioByEmail(form.email)
      if (existentes.some(u => u.email === form.email)) {
        setErrors({ email: 'Este e-mail já está cadastrado' })
        setLoading(false)
        return
      }
      await createUsuario({ ...form, criadoEm: new Date().toISOString() })
      navigate('/login', { state: { success: 'Cadastro realizado! Faça login para continuar.' } })
    } catch {
      setApiError('Erro ao realizar cadastro. Verifique se o servidor está rodando.')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <FaRibbon className="ribbon-icon" />
          <h1>Criar conta</h1>
          <p>Junte-se à nossa comunidade de conscientização</p>
        </div>

        {apiError && <div className="alert alert-error">{apiError}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
          <label>Nome completo</label>
            <input name="nome" value={form.nome} onChange={handleChange} placeholder="Seu nome completo" />
            {errors.nome && <span className="error">{errors.nome}</span>}
          </div>

          <div className="form-group">
          <label>E-mail</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="seu@email.com" />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>

          <div className="form-group">
          <label>Senha</label>
            <input name="senha" type="password" value={form.senha} onChange={handleChange} placeholder="Mínimo 6 caracteres" />
            {errors.senha && <span className="error">{errors.senha}</span>}
          </div>

          <div className="grid-2">
            <div className="form-group">
            <label>Telefone</label>
              <input name="telefone" value={form.telefone} onChange={handleChange} placeholder="(00) 00000-0000" />
              {errors.telefone && <span className="error">{errors.telefone}</span>}
            </div>
            <div className="form-group">
            <label>Data de nascimento</label>
              <input name="dataNascimento" type="date" value={form.dataNascimento} onChange={handleChange} max={maxData} />
              {errors.dataNascimento && <span className="error">{errors.dataNascimento}</span>}
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Cadastrando...' : 'Criar conta'}
          </button>
        </form>

        <div className="auth-footer">
          Já tem conta? <Link to="/login">Faça login</Link>
        </div>
      </div>
    </div>
  )
}
