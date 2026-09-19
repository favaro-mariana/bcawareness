import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaQuoteLeft, FaHeart } from 'react-icons/fa'
import { getDepoimentosByStatus, createDepoimento } from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import PageHero from '../../components/PageHero/PageHero'
import './Depoimentos.css'

export default function Depoimentos() {
  const { usuario } = useAuth()
  const [depoimentos, setDepoimentos] = useState([])
  const [form, setForm] = useState({ titulo: '', texto: '', autorizado: false })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    getDepoimentosByStatus('APROVADO').then(r => setDepoimentos(r.data)).catch(() => setDepoimentos([]))
  }, [])

  const validate = () => {
    const e = {}
    if (!form.titulo.trim()) e.titulo = 'Título é obrigatório'
    if (!form.texto.trim() || form.texto.length < 20) e.texto = 'Depoimento muito curto (mínimo 20 caracteres)'
    if (!form.autorizado) e.autorizado = 'Você precisa autorizar a publicação'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      await createDepoimento({
        titulo: form.titulo,
        texto: form.texto,
        autor: usuario.nome,
        usuarioId: usuario.id,
        status: 'PENDENTE',
        data: new Date().toISOString().split('T')[0]
      })
      setSuccess(true)
      setForm({ titulo: '', texto: '', autorizado: false })
      setErrors({})
    } catch {
      setErrors({ geral: 'Erro ao enviar. Tente novamente.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <PageHero titulo="Histórias de" destaque="Superação" subtitulo="Depoimentos reais de mulheres que enfrentaram o câncer de mama com coragem." />

      <section className="section">
        <div className="container">
          <div className="dep-layout">
            <div>
              <h2 className="section-title" data-aos="fade-up">Depoimentos <span className="pink-text">Aprovados</span></h2>
              <p className="section-subtitle" data-aos="fade-up" data-aos-delay="80">Histórias que inspiram e encorajam</p>
              <div className="dep-grid">
                {depoimentos.map((d, i) => (
                  <div key={d.id} className="dep-card" data-aos="fade-up" data-aos-delay={i * 80}>
                    <FaQuoteLeft className="dep-quote" aria-hidden="true" />
                    <h4>{d.titulo}</h4>
                    <p>{d.texto}</p>
                    <div className="dep-footer">
                      <FaHeart className="dep-heart" aria-hidden="true" />
                      <span>{d.usuario?.nome || 'Anônimo'}</span>
                      <span className="dep-data">{new Date(d.createdAt).toLocaleDateString('pt-BR')}</span>
                    </div>
                  </div>
                ))}
                {depoimentos.length === 0 && (
                  <p style={{ color: 'var(--gray)', fontFamily: 'var(--font-sub)' }}>Nenhum depoimento aprovado ainda.</p>
                )}
              </div>
            </div>

            <div className="dep-form-col" data-aos="fade-left">
              <div className="card">
                <h3>Compartilhe sua história</h3>
                <p style={{ color: 'var(--gray)', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                  {usuario ? 'Seu depoimento será revisado antes de ser publicado.' : 'Faça login para enviar seu depoimento.'}
                </p>

                {!usuario && (
                  <Link to="/login" className="btn btn-primary" style={{ display: 'block', textAlign: 'center' }} aria-label="Fazer login para enviar depoimento">
                    Fazer login
                  </Link>
                )}

                {usuario && (
                  <>
                    {success && <div className="alert alert-success">✅ Depoimento enviado! Aguarde aprovação.</div>}
                    {errors.geral && <div className="alert alert-error">{errors.geral}</div>}
                    <form onSubmit={handleSubmit} noValidate>
                      <div className="form-group">
                      <label htmlFor="dep-titulo">Título</label>
                        <input
                          id="dep-titulo"
                          value={form.titulo}
                          onChange={e => setForm({ ...form, titulo: e.target.value })}
                          placeholder="Ex: A detecção precoce salvou minha vida"
                          aria-required="true"
                        />
                        {errors.titulo && <span className="error">{errors.titulo}</span>}
                      </div>
                      <div className="form-group">
                      <label htmlFor="dep-texto">Seu depoimento</label>
                        <textarea
                          id="dep-texto"
                          value={form.texto}
                          onChange={e => setForm({ ...form, texto: e.target.value })}
                          rows={6}
                          placeholder="Conte sua história..."
                          aria-required="true"
                        />
                        {errors.texto && <span className="error">{errors.texto}</span>}
                      </div>
                      <div className="form-group">
                        <label className="checkbox-label">
                          <input
                            type="checkbox"
                            checked={form.autorizado}
                            onChange={e => setForm({ ...form, autorizado: e.target.checked })}
                            aria-label="Autorizar publicação do depoimento"
                          />
                          Autorizo a publicação deste depoimento no site
                        </label>
                        {errors.autorizado && <span className="error">{errors.autorizado}</span>}
                      </div>
                      <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading} aria-label="Enviar depoimento">
                        {loading ? 'Enviando...' : 'Enviar depoimento'}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
