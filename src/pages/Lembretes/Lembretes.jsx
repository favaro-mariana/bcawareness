import { useState, useEffect, useCallback } from 'react'
import { FaTrash, FaBell, FaPlus } from 'react-icons/fa'
import { getLembretesByUsuario, createLembrete, deleteLembrete } from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import PageHero from '../../components/PageHero/PageHero'
import './Lembretes.css'

const tiposExame = ['Mamografia', 'Ultrassonografia', 'Consulta Ginecológica', 'Consulta Mastologista', 'Exame de Sangue', 'Autoexame', 'Outro']

const initialForm = { tipoExame: '', data: '', emailNotificacao: '' }

export default function Lembretes() {
  const { usuario } = useAuth()
  const [lembretes, setLembretes] = useState([])
  const [form, setForm] = useState({ ...initialForm, emailNotificacao: usuario?.email || '' })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const carregar = useCallback(() => {
    getLembretesByUsuario(usuario.id)
      .then(r => setLembretes(r.data))
      .catch(() => setLembretes([]))
  }, [usuario.id])

  useEffect(() => { carregar() }, [carregar])

  const validate = () => {
    const e = {}
    if (!form.tipoExame) e.tipoExame = 'Selecione o tipo de exame'
    if (!form.data) e.data = 'Data é obrigatória'
    if (!form.emailNotificacao || !/\S+@\S+\.\S+/.test(form.emailNotificacao)) e.emailNotificacao = 'E-mail inválido'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      await createLembrete({ 
        tipoExame: form.tipoExame,
        dataLembrete: form.data,
        emailNotificacao: form.emailNotificacao,
        usuarioId: usuario.id
      })
      setSuccess(true)
      setForm({ ...initialForm, emailNotificacao: usuario.email })
      setErrors({})
      carregar()
      setTimeout(() => setSuccess(false), 3000)
    } catch {
      setErrors({ geral: 'Erro ao salvar. Tente novamente.' })
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Excluir este lembrete?')) return
    await deleteLembrete(id)
    carregar()
  }

  const hoje = new Date()

  return (
    <>
      <PageHero titulo="Lembretes de" destaque="Exames" subtitulo="Cadastre lembretes para não esquecer seus exames preventivos." />

      <section className="section">
        <div className="container">
          <div className="alert" style={{ background: '#e3f2fd', border: '1px solid #90caf9', color: '#1565c0', marginBottom: '2rem' }}>
            📧 <strong>Nota:</strong> O envio real de e-mails exigirá integração futura com Nodemailer ou SendGrid. Por ora, os lembretes são salvos e listados aqui.
          </div>

          <div className="diario-layout">
            <div className="card">
              <h3 className="diario-form-title"><FaPlus /> Novo Lembrete</h3>
              {success && <div className="alert alert-success">✅ Lembrete cadastrado!</div>}
              {errors.geral && <div className="alert alert-error">{errors.geral}</div>}
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                <label>Tipo de exame</label>
                  <select value={form.tipoExame} onChange={e => setForm({ ...form, tipoExame: e.target.value })}>
                    <option value="">Selecione...</option>
                    {tiposExame.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  {errors.tipoExame && <span className="error">{errors.tipoExame}</span>}
                </div>
                <div className="form-group">
                <label>Data do exame</label>
                  <input type="date" value={form.data} onChange={e => setForm({ ...form, data: e.target.value })} />
                  {errors.data && <span className="error">{errors.data}</span>}
                </div>
                <div className="form-group">
                <label>E-mail para notificação</label>
                  <input type="email" value={form.emailNotificacao} onChange={e => setForm({ ...form, emailNotificacao: e.target.value })} placeholder="seu@email.com" />
                  {errors.emailNotificacao && <span className="error">{errors.emailNotificacao}</span>}
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                  {loading ? 'Salvando...' : 'Cadastrar lembrete'}
                </button>
              </form>
            </div>

            <div>
              <h3 className="diario-hist-title"><FaBell /> Lembretes Ativos ({lembretes.length})</h3>
              {lembretes.length === 0 ? (
                <p style={{ color: 'var(--gray)', textAlign: 'center', padding: '2rem' }}>Nenhum lembrete cadastrado.</p>
              ) : (
                <div className="diario-lista">
                  {lembretes.map(l => {
                    const dataLembrete = new Date((l.dataLembrete || l.data) + 'T12:00:00')
                    const vencido = dataLembrete < hoje
                    return (
                      <div key={l.id} className={`diario-item ${vencido ? 'lembrete-vencido' : ''}`}>
                        <div className="diario-item-header">
                          <span className="diario-tipo">{l.tipoExame}</span>
                          <button onClick={() => handleDelete(l.id)} className="btn-delete" aria-label="Excluir lembrete"><FaTrash /></button>
                        </div>
                        <p className="diario-data">📅 {dataLembrete.toLocaleDateString('pt-BR')} {vencido && <span className="vencido-badge">Vencido</span>}</p>
                        <p className="diario-local">📧 {l.emailNotificacao}</p>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
