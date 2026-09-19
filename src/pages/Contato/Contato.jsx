import { useState } from 'react'
import { FaEnvelope, FaPhone, FaInstagram, FaFacebook, FaYoutube, FaMapMarkerAlt } from 'react-icons/fa'
import { createMensagem } from '../../services/api'
import './Contato.css'

const initialForm = { nome: '', email: '', assunto: '', mensagem: '' }

export default function Contato() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.nome.trim()) e.nome = 'Nome é obrigatório'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'E-mail inválido'
    if (!form.assunto.trim()) e.assunto = 'Assunto é obrigatório'
    if (!form.mensagem.trim() || form.mensagem.length < 10) e.mensagem = 'Mensagem muito curta'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      await createMensagem({ ...form, data: new Date().toISOString() })
      setSuccess(true)
      setForm(initialForm)
      setErrors({})
    } catch {
      setErrors({ geral: 'Erro ao enviar mensagem. Tente novamente.' })
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  return (
    <>
      <section className="contato-hero">
        <div className="container">
          <h1>Entre em <span className="pink-text">Contato</span></h1>
          <p>Tem dúvidas, sugestões ou quer saber mais? Fale conosco. Estamos aqui para ajudar.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contato-layout">
            <div className="contato-form-card">
              <h2>Envie uma mensagem</h2>

              {success && (
                <div className="alert alert-success">
                  ✅ Mensagem enviada com sucesso! Retornaremos em breve.
                </div>
              )}
              {errors.geral && <div className="alert alert-error">{errors.geral}</div>}

              <form onSubmit={handleSubmit} noValidate>
                <div className="grid-2">
                  <div className="form-group">
                  <label>Nome</label>
                    <input name="nome" value={form.nome} onChange={handleChange} placeholder="Seu nome completo" />
                    {errors.nome && <span className="error">{errors.nome}</span>}
                  </div>
                  <div className="form-group">
                  <label>E-mail</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="seu@email.com" />
                    {errors.email && <span className="error">{errors.email}</span>}
                  </div>
                </div>
                <div className="form-group">
                <label>Assunto</label>
                  <input name="assunto" value={form.assunto} onChange={handleChange} placeholder="Qual o assunto?" />
                  {errors.assunto && <span className="error">{errors.assunto}</span>}
                </div>
                <div className="form-group">
                <label>Mensagem</label>
                  <textarea name="mensagem" value={form.mensagem} onChange={handleChange} rows={5} placeholder="Escreva sua mensagem..." />
                  {errors.mensagem && <span className="error">{errors.mensagem}</span>}
                </div>
                <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%' }}>
                  {loading ? 'Enviando...' : 'Enviar mensagem'}
                </button>
              </form>
            </div>

            <div className="contato-info">
              <div className="info-item">
                <FaEnvelope className="info-item-icon" />
                <div>
                  <h4>E-mail</h4>
                  <a href="mailto:contato@bcawareness.org">contato@bcawareness.org</a>
                </div>
              </div>
              <div className="info-item">
                <FaPhone className="info-item-icon" />
                <div>
                  <h4>Telefone</h4>
                  <p>0800 000 0000 (gratuito)</p>
                </div>
              </div>
              <div className="info-item">
                <FaMapMarkerAlt className="info-item-icon" />
                <div>
                  <h4>Localização</h4>
                  <p>Brasil — Atendimento nacional</p>
                </div>
              </div>
              <div className="info-item">
                <FaInstagram className="info-item-icon" />
                <div>
                  <h4>Redes Sociais</h4>
                  <div className="social-links">
                    <a href="#" aria-label="Instagram"><FaInstagram /></a>
                    <a href="#" aria-label="Facebook"><FaFacebook /></a>
                    <a href="#" aria-label="YouTube"><FaYoutube /></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
