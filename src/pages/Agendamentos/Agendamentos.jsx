import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FaTrash, FaCalendarCheck } from 'react-icons/fa'
import { getAgendamentosByUsuario, createAgendamento, deleteAgendamento, getHospitais } from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import PageHero from '../../components/PageHero/PageHero'

const tiposConsulta = ['Consulta Mastologista', 'Mamografia', 'Ultrassonografia', 'Consulta Oncologista', 'Retorno', 'Outro']

const initialForm = { nome: '', email: '', telefone: '', hospitalId: '', data: '', horario: '', tipoConsulta: '' }

export default function Agendamentos() {
  const { usuario } = useAuth()
  const [searchParams] = useSearchParams()
  const hospitalIdParam = searchParams.get('hospital')

  const [agendamentos, setAgendamentos] = useState([])
  const [hospitais, setHospitais] = useState([])
  const [form, setForm] = useState({
    ...initialForm,
    nome: usuario?.nome || '',
    email: usuario?.email || '',
    hospitalId: hospitalIdParam || ''
  })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    getHospitais().then(r => setHospitais(r.data)).catch(() => {})
    if (usuario) {
      getAgendamentosByUsuario(usuario.id)
        .then(r => setAgendamentos(r.data))
        .catch(() => setAgendamentos([]))
    }
  }, [usuario])

  const validate = () => {
    const e = {}
    if (!form.nome.trim()) e.nome = 'Nome é obrigatório'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'E-mail inválido'
    if (!form.telefone.trim()) e.telefone = 'Telefone é obrigatório'
    if (!form.hospitalId) e.hospitalId = 'Selecione um hospital'
    if (!form.data) e.data = 'Data é obrigatória'
    if (!form.horario) e.horario = 'Horário é obrigatório'
    if (!form.tipoConsulta) e.tipoConsulta = 'Selecione o tipo de consulta'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      const hospital = hospitais.find(h => String(h.id) === String(form.hospitalId))
      await createAgendamento({
        ...form,
        hospitalNome: hospital?.nome || '',
        usuarioId: usuario?.id || null,
        criadoEm: new Date().toISOString()
      })
      setSuccess(true)
      setForm({ ...initialForm, nome: usuario?.nome || '', email: usuario?.email || '' })
      setErrors({})
      if (usuario) {
        getAgendamentosByUsuario(usuario.id).then(r => setAgendamentos(r.data))
      }
      setTimeout(() => setSuccess(false), 4000)
    } catch {
      setErrors({ geral: 'Erro ao agendar. Tente novamente.' })
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Cancelar este agendamento?')) return
    await deleteAgendamento(id)
    setAgendamentos(prev => prev.filter(a => a.id !== id))
  }

  return (
    <>
      <PageHero titulo="Agendamento de" destaque="Consultas" subtitulo="Agende sua consulta em um dos hospitais parceiros." />

      <section className="section">
        <div className="container">
          <div className="diario-layout">
            <div className="card">
              <h3 className="diario-form-title"><FaCalendarCheck /> Novo Agendamento</h3>
              {success && <div className="alert alert-success">✅ Agendamento realizado com sucesso!</div>}
              {errors.geral && <div className="alert alert-error">{errors.geral}</div>}
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                <label>Nome completo</label>
                  <input value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })} placeholder="Seu nome" />
                  {errors.nome && <span className="error">{errors.nome}</span>}
                </div>
                <div className="grid-2">
                  <div className="form-group">
                  <label>E-mail</label>
                    <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="seu@email.com" />
                    {errors.email && <span className="error">{errors.email}</span>}
                  </div>
                  <div className="form-group">
                  <label>Telefone</label>
                    <input value={form.telefone} onChange={e => setForm({ ...form, telefone: e.target.value })} placeholder="(00) 00000-0000" />
                    {errors.telefone && <span className="error">{errors.telefone}</span>}
                  </div>
                </div>
                <div className="form-group">
                <label>Hospital</label>
                  <select value={form.hospitalId} onChange={e => setForm({ ...form, hospitalId: e.target.value })}>
                    <option value="">Selecione um hospital...</option>
                    {hospitais.map(h => <option key={h.id} value={h.id}>{h.nome} — {h.cidade}/{h.estado}</option>)}
                  </select>
                  {errors.hospitalId && <span className="error">{errors.hospitalId}</span>}
                </div>
                <div className="form-group">
                <label>Tipo de consulta</label>
                  <select value={form.tipoConsulta} onChange={e => setForm({ ...form, tipoConsulta: e.target.value })}>
                    <option value="">Selecione...</option>
                    {tiposConsulta.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  {errors.tipoConsulta && <span className="error">{errors.tipoConsulta}</span>}
                </div>
                <div className="grid-2">
                  <div className="form-group">
                  <label>Data desejada</label>
                    <input type="date" value={form.data} onChange={e => setForm({ ...form, data: e.target.value })} />
                    {errors.data && <span className="error">{errors.data}</span>}
                  </div>
                  <div className="form-group">
                  <label>Horário preferencial</label>
                    <input type="time" value={form.horario} onChange={e => setForm({ ...form, horario: e.target.value })} />
                    {errors.horario && <span className="error">{errors.horario}</span>}
                  </div>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                  {loading ? 'Agendando...' : 'Confirmar agendamento'}
                </button>
              </form>
            </div>

            {usuario && (
              <div>
                <h3 className="diario-hist-title"><FaCalendarCheck /> Meus Agendamentos ({agendamentos.length})</h3>
                {agendamentos.length === 0 ? (
                  <p style={{ color: 'var(--gray)', textAlign: 'center', padding: '2rem' }}>Nenhum agendamento realizado.</p>
                ) : (
                  <div className="diario-lista">
                    {agendamentos.map(a => (
                      <div key={a.id} className="diario-item">
                        <div className="diario-item-header">
                          <span className="diario-tipo">{a.tipoConsulta}</span>
                          <button onClick={() => handleDelete(a.id)} className="btn-delete" aria-label="Cancelar agendamento"><FaTrash /></button>
                        </div>
                        <p className="diario-local">🏥 {a.hospital?.nome || a.hospitalNome}</p>
                        <p className="diario-data">📅 {a.dataDesejada ? new Date(a.dataDesejada + 'T12:00:00').toLocaleDateString('pt-BR') : '—'} às {a.horario}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
