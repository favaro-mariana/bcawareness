import { useState, useEffect, useCallback } from 'react'
import { FaTrash, FaPlus, FaNotesMedical } from 'react-icons/fa'
import { getDiarioByUsuario, createDiario, deleteDiario } from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import PageHero from '../../components/PageHero/PageHero'
import './DiarioSaude.css'

const tiposExame = ['Mamografia', 'Ultrassonografia', 'Ressonância Magnética', 'Biópsia', 'Exame Clínico', 'Consulta Médica', 'Exame de Sangue', 'Outro']

const initialForm = { tipoExame: '', dataRealizacao: '', local: '', observacoes: '' }

export default function DiarioSaude() {
  const { usuario } = useAuth()
  const [registros, setRegistros] = useState([])
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const carregar = useCallback(() => {
    getDiarioByUsuario(usuario.id)
      .then(r => setRegistros(r.data))
      .catch(() => setRegistros([]))
  }, [usuario.id])

  useEffect(() => { carregar() }, [carregar])

  const validate = () => {
    const e = {}
    if (!form.tipoExame) e.tipoExame = 'Selecione o tipo de exame'
    if (!form.dataRealizacao) e.dataRealizacao = 'Data é obrigatória'
    if (!form.local.trim()) e.local = 'Local é obrigatório'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      await createDiario({ 
        tipoExame: form.tipoExame,
        dataRealizacao: form.dataRealizacao,
        localRealizacao: form.local,
        observacoes: form.observacoes,
        usuarioId: usuario.id
      })
      setSuccess(true)
      setForm(initialForm)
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
    if (!confirm('Excluir este registro?')) return
    await deleteDiario(id)
    carregar()
  }

  return (
    <>
      <PageHero titulo="Diário de" destaque="Saúde" subtitulo="Registre seus exames e acompanhe seu histórico de saúde." />

      <section className="section">
        <div className="container">
          <div className="diario-layout">
            <div className="card">
              <h3 className="diario-form-title"><FaPlus /> Novo Registro</h3>
              {success && <div className="alert alert-success">✅ Registro salvo com sucesso!</div>}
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
                <div className="grid-2">
                  <div className="form-group">
                  <label>Data de realização</label>
                    <input type="date" value={form.dataRealizacao} onChange={e => setForm({ ...form, dataRealizacao: e.target.value })} />
                    {errors.dataRealizacao && <span className="error">{errors.dataRealizacao}</span>}
                  </div>
                  <div className="form-group">
                  <label>Local / Hospital</label>
                    <input value={form.local} onChange={e => setForm({ ...form, local: e.target.value })} placeholder="Nome do local" />
                    {errors.local && <span className="error">{errors.local}</span>}
                  </div>
                </div>
                <div className="form-group">
                <label>Observações (opcional)</label>
                  <textarea value={form.observacoes} onChange={e => setForm({ ...form, observacoes: e.target.value })} rows={3} placeholder="Resultados, médico responsável, etc." />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                  {loading ? 'Salvando...' : 'Salvar registro'}
                </button>
              </form>
            </div>

            <div>
              <h3 className="diario-hist-title"><FaNotesMedical /> Histórico ({registros.length})</h3>
              {registros.length === 0 ? (
                <p style={{ color: 'var(--gray)', textAlign: 'center', padding: '2rem' }}>Nenhum registro ainda.</p>
              ) : (
                <div className="diario-lista">
                  {registros.map(r => (
                    <div key={r.id} className="diario-item">
                      <div className="diario-item-header">
                        <span className="diario-tipo">{r.tipoExame}</span>
                        <button onClick={() => handleDelete(r.id)} className="btn-delete" aria-label="Excluir registro"><FaTrash /></button>
                      </div>
                      <p className="diario-data">📅 {new Date(r.dataRealizacao + 'T12:00:00').toLocaleDateString('pt-BR')}</p>
                      <p className="diario-local">🏥 {r.localRealizacao}</p>
                      {r.observacoes && <p className="diario-obs">{r.observacoes}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
