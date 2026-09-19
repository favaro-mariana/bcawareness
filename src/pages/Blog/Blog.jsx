import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaCalendar, FaUser, FaSearch, FaClock } from 'react-icons/fa'
import { getArtigos } from '../../services/api'
import PageHero from '../../components/PageHero/PageHero'
import './Blog.css'

const categorias = [
  { value: '', label: 'Todos' },
  { value: 'Autoexame', label: 'Autoexame' },
  { value: 'Exames', label: 'Exames' },
  { value: 'Prevenção', label: 'Prevenção' },
  { value: 'Tratamento', label: 'Tratamento' },
  { value: 'Notícias', label: 'Notícias' },
]

function tempoLeitura(texto) {
  if (!texto) return '1 min'
  const palavras = texto.trim().split(/\s+/).length
  return `${Math.max(1, Math.round(palavras / 200))} min`
}

export default function Blog() {
  const [artigos, setArtigos] = useState([])
  const [categoria, setCategoria] = useState('')
  const [busca, setBusca] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    getArtigos({ publicado: 1 })
      .then(r => setArtigos(r.data))
      .catch(() => setArtigos([]))
      .finally(() => setLoading(false))
  }, [])

  const filtrados = artigos.filter(a => {
    const matchCat = !categoria || a.categoria === categoria
    const matchBusca = !busca ||
      a.titulo?.toLowerCase().includes(busca.toLowerCase()) ||
      a.resumo?.toLowerCase().includes(busca.toLowerCase())
    return matchCat && matchBusca
  })

  const destaque = filtrados[0]
  const demais = filtrados.slice(1)

  return (
    <>
      <PageHero titulo="Blog" destaque="BC Awareness" subtitulo="Artigos, dicas e informações sobre saúde da mama escritos por especialistas." />

      <section className="section">
        <div className="container">

          {/* Barra de busca + filtros */}
          <div className="blog-toolbar" data-aos="fade-up">
            <div className="blog-search-wrap">
              <FaSearch className="blog-search-icon" aria-hidden="true" />
              <input
                className="blog-search"
                placeholder="Buscar artigos..."
                value={busca}
                onChange={e => setBusca(e.target.value)}
                aria-label="Buscar artigos"
              />
            </div>
            <div className="blog-cats">
              {categorias.map(c => (
                <button
                  key={c.value}
                  className={`cat-btn ${categoria === c.value ? 'active' : ''}`}
                  onClick={() => setCategoria(c.value)}
                  aria-pressed={categoria === c.value}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="page-loader">
              <div className="loader-ribbon" aria-label="Carregando artigos..." />
              <span>Carregando artigos...</span>
            </div>
          ) : filtrados.length === 0 ? (
            <p className="blog-empty">Nenhum artigo encontrado.</p>
          ) : (
            <>
              {/* Artigo em destaque */}
              {destaque && !busca && !categoria && (
                <Link
                  to={`/blog/${destaque.id}`}
                  className="blog-destaque"
                  data-aos="fade-up"
                  aria-label={`Ler artigo em destaque: ${destaque.titulo}`}
                >
                  <div
                    className="blog-destaque-img"
                    style={{ backgroundImage: destaque.imagem_capa ? `url(${destaque.imagem_capa})` : undefined }}
                    role="img"
                    aria-label={destaque.titulo}
                  />
                  <div className="blog-destaque-body">
                    <span className="blog-cat-badge">{destaque.categoria}</span>
                    <h2>{destaque.titulo}</h2>
                    <p>{destaque.resumo}</p>
                    <div className="blog-meta">
                      <span><FaUser aria-hidden="true" /> {destaque.autor}</span>
                      <span><FaCalendar aria-hidden="true" /> {new Date(destaque.created_at).toLocaleDateString('pt-BR')}</span>
                      <span><FaClock aria-hidden="true" /> {tempoLeitura(destaque.conteudo)} leitura</span>
                    </div>
                  </div>
                </Link>
              )}

              {/* Grid de artigos */}
              <div className="blog-grid">
                {(busca || categoria ? filtrados : demais).map((a, i) => (
                  <Link
                    to={`/blog/${a.id}`}
                    key={a.id}
                    className="blog-card"
                    data-aos="fade-up"
                    data-aos-delay={i * 60}
                    aria-label={`Ler artigo: ${a.titulo}`}
                  >
                    <div
                      className="blog-img"
                      style={{ backgroundImage: a.imagem_capa ? `url(${a.imagem_capa})` : undefined }}
                      role="img"
                      aria-label={a.titulo}
                    >
                      <span className="blog-cat-badge">{a.categoria}</span>
                    </div>
                    <div className="blog-body">
                      <h3>{a.titulo}</h3>
                      <p>{a.resumo}</p>
                      <div className="blog-meta">
                        <span><FaUser aria-hidden="true" /> {a.autor}</span>
                        <span><FaCalendar aria-hidden="true" /> {new Date(a.created_at).toLocaleDateString('pt-BR')}</span>
                        <span><FaClock aria-hidden="true" /> {tempoLeitura(a.conteudo)} leitura</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
