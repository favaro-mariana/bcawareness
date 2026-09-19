import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  FaRibbon, FaSearch, FaHeartbeat, FaUsers, FaHospital,
  FaExclamationTriangle, FaShieldAlt, FaHandHoldingHeart,
  FaQuoteLeft, FaNewspaper, FaArrowRight
} from 'react-icons/fa'
import { getDepoimentos, getArtigos } from '../../services/api'
import './Home.css'

const stats = [
  { icon: <FaUsers />, number: '66 mil', label: 'novos casos estimados por ano no Brasil' },
  { icon: <FaRibbon />, number: '1 em 8', label: 'mulheres terá câncer de mama na vida' },
  { icon: <FaHeartbeat />, number: '95%', label: 'de sobrevivência quando detectado cedo' },
  { icon: <FaHospital />, number: '15+', label: 'hospitais especializados cadastrados' },
]

const quickLinks = [
  { icon: <FaExclamationTriangle />, title: 'Sintomas', desc: 'Conheça os sinais de alerta e quando procurar um médico.', to: '/sobre', cta: 'Saiba mais' },
  { icon: <FaShieldAlt />, title: 'Prevenção', desc: 'Hábitos saudáveis e exames que podem salvar sua vida.', to: '/prevencao', cta: 'Ver dicas' },
  { icon: <FaHandHoldingHeart />, title: 'Autoexame', desc: 'Aprenda o passo a passo do autoexame das mamas.', to: '/prevencao#autoexame', cta: 'Aprender' },
]

export default function Home() {
  const [depoimentos, setDepoimentos] = useState([])
  const [artigos, setArtigos] = useState([])

  useEffect(() => {
    getDepoimentos({ status: 'aprovado', _limit: 3 }).then(r => setDepoimentos(r.data)).catch(() => {})
    getArtigos({ publicado: true, _limit: 3 }).then(r => setArtigos(r.data)).catch(() => {})
  }, [])

  return (
    <>
      {/* ── BANNER ── */}
      <section className="banner" aria-label="Banner principal">
        <span className="banner-ribbon-deco" aria-hidden="true">🎀</span>
        <div className="container">
          <div className="banner-content">
            <span className="banner-tag">🎀 Outubro Rosa — Conscientização</span>
            <h1>A prevenção é o <em>primeiro passo</em> para a cura</h1>
            <p className="banner-sub">
              Informação, cuidado e apoio para você e quem você ama. Conheça os sinais,
              faça o autoexame e encontre hospitais especializados perto de você.
            </p>
            <div className="banner-actions">
              <Link to="/hospitais" className="btn btn-white btn-lg" aria-label="Encontrar hospital especializado">
                <FaSearch aria-hidden="true" /> Encontre um hospital
              </Link>
              <Link to="/teste-risco" className="btn btn-outline" style={{ borderColor: 'rgba(255,255,255,0.7)', color: '#fff' }} aria-label="Fazer teste de risco">
                Teste de Risco <FaArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Wave */}
      <div className="wave-top" aria-hidden="true">
        <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="#FCE4EC" />
        </svg>
      </div>

      {/* ── STATS ── */}
      <section className="stats-section" aria-label="Estatísticas sobre câncer de mama">
        <div className="container">
          <div className="stats-grid">
            {stats.map((s, i) => (
              <div key={s.label} className="stat-item" data-aos="fade-up" data-aos-delay={i * 80}>
                <div className="stat-icon" aria-hidden="true">{s.icon}</div>
                <div className="stat-number">{s.number}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wave */}
      <div aria-hidden="true">
        <svg viewBox="0 0 1440 50" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', background: '#fff' }}>
          <path d="M0,25 C480,50 960,0 1440,25 L1440,0 L0,0 Z" fill="#FCE4EC" />
        </svg>
      </div>

      {/* ── QUICK LINKS ── */}
      <section className="section quick-links-section" aria-label="Links rápidos">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">O que você precisa <span className="pink-text">saber</span></h2>
            <p className="section-subtitle">Acesse informações essenciais sobre câncer de mama</p>
          </div>
          <div className="quick-links-grid">
            {quickLinks.map((q, i) => (
              <div key={q.title} className="quick-card" data-aos="fade-up" data-aos-delay={i * 100}>
                <div className="quick-icon" aria-hidden="true">{q.icon}</div>
                <h3>{q.title}</h3>
                <p>{q.desc}</p>
                <Link to={q.to} className="btn btn-primary btn-sm" aria-label={`${q.cta} sobre ${q.title}`}>{q.cta}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BLOG PREVIEW ── */}
      {artigos.length > 0 && (
        <section className="section blog-preview-section" aria-label="Artigos em destaque">
          <div className="container">
            <div className="section-header" data-aos="fade-up">
              <h2 className="section-title">
                <FaNewspaper style={{ color: 'var(--pink)', marginRight: '0.5rem', verticalAlign: 'middle' }} aria-hidden="true" />
                Artigos em <span className="pink-text">Destaque</span>
              </h2>
              <p className="section-subtitle">Conteúdo educativo escrito por especialistas</p>
            </div>
            <div className="grid-3">
              {artigos.map((a, i) => (
                <Link to={`/blog/${a.id}`} key={a.id} className="blog-card-home" data-aos="fade-up" data-aos-delay={i * 100} aria-label={`Ler artigo: ${a.titulo}`}>
                  <div className="blog-card-home-img" style={{ backgroundImage: `url(${a.imagem_capa})` }} role="img" aria-label={a.titulo}>
                    <span className="blog-cat-badge-home">{a.categoria}</span>
                  </div>
                  <div className="blog-card-home-body">
                    <h4>{a.titulo}</h4>
                    <p>{a.resumo}</p>
                  </div>
                </Link>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '2.5rem' }} data-aos="fade-up">
              <Link to="/blog" className="btn btn-outline" aria-label="Ver todos os artigos do blog">Ver todos os artigos</Link>
            </div>
          </div>
        </section>
      )}

      {/* ── DEPOIMENTOS ── */}
      {depoimentos.length > 0 && (
        <section className="section dep-section-home" aria-label="Depoimentos de superação">
          <div className="container">
            <div className="section-header" data-aos="fade-up">
              <h2 className="section-title">Histórias de <span className="pink-text">Superação</span></h2>
              <p className="section-subtitle">Mulheres reais que enfrentaram o câncer de mama com coragem</p>
            </div>
            <div className="grid-3">
              {depoimentos.map((d, i) => (
                <div key={d.id} className="dep-card-home" data-aos="fade-up" data-aos-delay={i * 100}>
                  <FaQuoteLeft className="dep-quote-home" aria-hidden="true" />
                  <h4>{d.titulo}</h4>
                  <p>{d.texto.length > 150 ? d.texto.slice(0, 150) + '...' : d.texto}</p>
                  <span className="dep-autor-home">— {d.autor}</span>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '2.5rem' }} data-aos="fade-up">
              <Link to="/depoimentos" className="btn btn-outline" aria-label="Ver todos os depoimentos">Ver todos os depoimentos</Link>
            </div>
          </div>
        </section>
      )}

      {/* ── VIDEO ── */}
      <section className="section video-section" aria-label="Vídeo sobre autoexame">
        <div className="container">
          <div className="video-wrapper">
            <div className="video-embed" data-aos="fade-right">
              <iframe
              src="https://www.youtube.com/embed/A0-yWcGOeKo?si=iyF47erX1aqYt5XL"
                title="Como fazer o autoexame das mamas"
                allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                aria-label="Vídeo: Como fazer o autoexame das mamas"
              />
            </div>
            <div className="video-text" data-aos="fade-left">
              <h2>Aprenda a fazer o <span className="pink-text">autoexame</span></h2>
              <p>O autoexame das mamas é uma prática simples que pode ser feita mensalmente em casa. Ele não substitui a mamografia, mas ajuda a identificar mudanças que merecem atenção médica.</p>
              <p>Mulheres a partir dos 40 anos devem realizar mamografia anualmente. Converse com seu médico sobre a frequência ideal para o seu caso.</p>
              <Link to="/prevencao" className="btn btn-primary" aria-label="Ver passo a passo do autoexame">Ver passo a passo</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
