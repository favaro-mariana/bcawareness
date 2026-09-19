import { useState, useEffect } from 'react'
import { FaChevronDown, FaSearch } from 'react-icons/fa'
import { getFaqs } from '../../services/api'
import PageHero from '../../components/PageHero/PageHero'
import './FAQ.css'

const cats = ['', 'Sintomas', 'Prevenção', 'Tratamento', 'Exames', 'Autoexame', 'Hospitais']
const catLabels = { '': 'Todas', 'Sintomas': 'Sintomas', 'Prevenção': 'Prevenção', 'Tratamento': 'Tratamento', 'Exames': 'Exames', 'Autoexame': 'Autoexame', 'Hospitais': 'Hospitais' }

export default function FAQ() {
  const [faqs, setFaqs] = useState([])
  const [busca, setBusca] = useState('')
  const [catAtiva, setCatAtiva] = useState('')
  const [aberto, setAberto] = useState(null)

  useEffect(() => {
    getFaqs().then(r => setFaqs(r.data)).catch(() => setFaqs([]))
  }, [])

  const filtrados = faqs.filter(f => {
    const matchCat = !catAtiva || f.categoria === catAtiva
    const matchBusca = !busca || f.pergunta.toLowerCase().includes(busca.toLowerCase()) || f.resposta.toLowerCase().includes(busca.toLowerCase())
    return matchCat && matchBusca
  })

  const grupos = filtrados.reduce((acc, f) => {
    if (!acc[f.categoria]) acc[f.categoria] = []
    acc[f.categoria].push(f)
    return acc
  }, {})

  return (
    <>
      <PageHero titulo="Perguntas" destaque="Frequentes" subtitulo="Encontre respostas para as dúvidas mais comuns sobre câncer de mama." />

      <section className="section">
        <div className="container">
          <div data-aos="fade-up">
            <div className="faq-search-wrap">
              <FaSearch className="faq-search-icon" aria-hidden="true" />
              <input
                className="faq-search"
                placeholder="Buscar pergunta..."
                value={busca}
                onChange={e => setBusca(e.target.value)}
                aria-label="Buscar perguntas frequentes"
              />
            </div>

            <div className="faq-cats">
              {cats.map(c => (
                <button
                  key={c}
                  className={`cat-btn ${catAtiva === c ? 'active' : ''}`}
                  onClick={() => setCatAtiva(c)}
                  aria-pressed={catAtiva === c}
                  aria-label={`Filtrar por ${catLabels[c]}`}
                >
                  {catLabels[c]}
                </button>
              ))}
            </div>
          </div>

          {Object.keys(grupos).length === 0 && <p className="no-faq">Nenhuma pergunta encontrada.</p>}

          {Object.entries(grupos).map(([cat, items], gi) => (
            <div key={cat} className="faq-group" data-aos="fade-up" data-aos-delay={gi * 60}>
              <h3 className="faq-group-title">{catLabels[cat] || cat}</h3>
              {items.map(f => (
                <div key={f.id} className="faq-item">
                  <button
                    className={`faq-question ${aberto === f.id ? 'open' : ''}`}
                    onClick={() => setAberto(aberto === f.id ? null : f.id)}
                    aria-expanded={aberto === f.id}
                    aria-controls={`faq-answer-${f.id}`}
                  >
                    {f.pergunta}
                    <FaChevronDown className="faq-icon" aria-hidden="true" />
                  </button>
                  {aberto === f.id && (
                    <div className="faq-answer" id={`faq-answer-${f.id}`} role="region">
                      {f.resposta}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
