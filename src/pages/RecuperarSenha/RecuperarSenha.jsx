import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaRibbon } from 'react-icons/fa'
import { getUsuarioByEmail } from '../../services/api'
import '../Cadastro/auth.css'

export default function RecuperarSenha() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email || !/\S+@\S+\.\S+/.test(email)) { setError('E-mail inválido'); return }
    setLoading(true)
    try {
      const { data } = await getUsuarioByEmail(email)
      if (!data.length) { setError('E-mail não encontrado em nossa base de dados.'); setLoading(false); return }
      setSuccess(true)
    } catch {
      setError('Erro ao verificar. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <FaRibbon className="ribbon-icon" />
          <h1>Recuperar senha</h1>
          <p>Informe seu e-mail para receber as instruções</p>
        </div>

        {success ? (
          <div>
            <div className="alert alert-success">
              ✅ E-mail encontrado! Em uma versão com backend real, você receberia um link de recuperação.<br /><br />
              <strong>Nota:</strong> O envio real de e-mail exigirá integração com Nodemailer ou SendGrid.
            </div>
            <Link to="/login" className="btn btn-primary" style={{ display: 'block', textAlign: 'center', marginTop: '1rem' }}>
              Voltar ao login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            {error && <div className="alert alert-error">{error}</div>}
            <div className="form-group">
            <label>E-mail cadastrado</label>
              <input
                type="email"
                value={email}
                onChange={e => { setEmail(e.target.value); setError('') }}
                placeholder="seu@email.com"
                aria-label="E-mail para recuperação de senha"
              />
            </div>
            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? 'Verificando...' : 'Enviar instruções'}
            </button>
          </form>
        )}

        <div className="auth-footer">
          <Link to="/login">← Voltar ao login</Link>
        </div>
      </div>
    </div>
  )
}
