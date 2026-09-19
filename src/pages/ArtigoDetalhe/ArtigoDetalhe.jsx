import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { FaCalendar, FaUser, FaTag, FaArrowLeft, FaClock } from 'react-icons/fa'
import { getArtigoById } from '../../services/api'
import './ArtigoDetalhe.css'

function tempoLeitura(texto) {
  if (!texto) return '1 min'
  const palavras = texto.replace(/<[^>]+>/g, '').trim().split(/\s+/).length
  return `${Math.max(1, Math.round(palavras / 200))} min`
}

function isHTML(str) {
  return str && /<[a-z][\s\S]*>/i.test(str)
}

export default function ArtigoDetalhe() {
  const { id } = useParams()
  const [artigo, setArtigo] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getArtigoById(id)
      .then(r => setArtigo(r.data))
      .catch(() => setArtigo(null))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return (
    <div className="page-loader">
      <div className="loader-ribbon" aria-label="Carregando artigo..." />
      <span>Carregando artigo...</span>
    </div>
  )

  if (!artigo) return (
    <div style={{ textAlign: 'center', padding: '5rem 2rem', color: 'var(--gray)', fontFamily: 'var(--font-sub)' }}>
      <p>Artigo não encontrado.</p>
      <Link to="/blog" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>Voltar ao Blog</Link>
    </div>
  )

  return (
    <div className="artigo-layout">
      <Link to="/blog" className="artigo-back" aria-label="Voltar para o Blog">
        <FaArrowLeft aria-hidden="true" /> Voltar ao Blog
      </Link>

      <span className="artigo-cat-badge">{artigo.categoria}</span>

      <h1 className="artigo-titulo" data-aos="fade-up">{artigo.titulo}</h1>

      <div className="artigo-meta" data-aos="fade-up" data-aos-delay="80">
        <span><FaUser aria-hidden="true" /> {artigo.autor}</span>
        <span><FaCalendar aria-hidden="true" /> {new Date(artigo.created_at).toLocaleDateString('pt-BR')}</span>
        <span><FaTag aria-hidden="true" /> {artigo.categoria}</span>
        <span><FaClock aria-hidden="true" /> {tempoLeitura(artigo.conteudo)} de leitura</span>
      </div>

      {artigo.imagem_capa && (
        <img
          src={artigo.imagem_capa}
          alt={artigo.titulo}
          className="artigo-hero-img"
          data-aos="fade-up"
          data-aos-delay="120"
        />
      )}

      <div
        className="artigo-conteudo"
        data-aos="fade-up"
        data-aos-delay="160"
        {...(isHTML(artigo.conteudo)
          ? { dangerouslySetInnerHTML: { __html: artigo.conteudo } }
          : {}
        )}
      >
        {!isHTML(artigo.conteudo) && artigo.conteudo}
      </div>
    </div>
  )
}
