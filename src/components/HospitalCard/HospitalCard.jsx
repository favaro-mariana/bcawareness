import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaMapMarkerAlt, FaPhone, FaHospital, FaStar, FaRegStar, FaInfoCircle } from 'react-icons/fa'
import { getAvaliacoes, createAvaliacao } from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import './HospitalCard.css'

function Estrelas({ nota, onRate, readonly }) {
  return (
    <div className="estrelas" aria-label={`Avaliação: ${nota} de 5`}>
      {[1, 2, 3, 4, 5].map(n => (
        <button
          key={n}
          type="button"
          onClick={() => !readonly && onRate?.(n)}
          className={`estrela-btn ${readonly ? 'readonly' : ''}`}
          aria-label={`${n} estrela${n > 1 ? 's' : ''}`}
        >
          {n <= nota ? <FaStar /> : <FaRegStar />}
        </button>
      ))}
    </div>
  )
}

export default function HospitalCard({ hospital, distancia, tipos = [] }) {
  const { usuario } = useAuth()
  const { id, nome, cidade, estado, endereco, telefone, website, fotoUrl, horarioFuncionamento, avaliacaoMedia, totalAvaliacoes } = hospital
  const [avaliacoes, setAvaliacoes] = useState([])
  const [nota, setNota] = useState(0)
  const [comentario, setComentario] = useState('')
  const [jaAvaliou, setJaAvaliou] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [enviando, setEnviando] = useState(false)

  useEffect(() => {
    getAvaliacoes({ hospitalId: id })
      .then(r => {
        setAvaliacoes(r.data)
        if (usuario) setJaAvaliou(r.data.some(a => a.usuario_id === usuario.id))
      })
      .catch(() => {})
  }, [id, usuario])

  const media = avaliacoes.length
    ? (avaliacoes.reduce((s, a) => s + a.nota, 0) / avaliacoes.length).toFixed(1)
    : null

  const handleAvaliar = async () => {
    if (!nota) return
    setEnviando(true)
    try {
      await createAvaliacao({ hospitalId: id, usuarioId: usuario.id, nota, comentario, data: new Date().toISOString() })
      setJaAvaliou(true)
      setShowForm(false)
      const r = await getAvaliacoes({ hospitalId: id })
      setAvaliacoes(r.data)
    } catch { /* silencioso */ }
    finally { setEnviando(false) }
  }

  return (
    <div className="hospital-card">
      <div className="hospital-card-header">
        {fotoUrl
          ? <img src={fotoUrl} alt={nome} className="hospital-foto" style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 8, marginBottom: 8 }} />
          : <FaHospital className="hospital-icon" />}
        <div>
          <h3>{nome}</h3>
          <div className="hospital-card-badges">
            {tipos.map(t => (
              <span key={t} className={`badge ${t === 'SUS' ? 'badge-sus' : 'badge-convenio'}`}>
                {t === 'CONVENIO' ? 'Convênio' : 'SUS'}
              </span>
            ))}
            {distancia != null && (
              <span className="badge badge-dist">{distancia.toFixed(0)} km</span>
            )}
          </div>
        </div>
      </div>

      <div className="hospital-info">
        <p><FaMapMarkerAlt /> {endereco} — {cidade}/{estado}</p>
        {telefone && <p><FaPhone /> {telefone}</p>}
        {horarioFuncionamento && <p>🕐 {horarioFuncionamento}</p>}
      </div>

      <div className="hospital-rating">
        {avaliacaoMedia ? (
          <span className="rating-media">
            <FaStar style={{ color: '#f59e0b' }} /> {avaliacaoMedia} ({totalAvaliacoes} avaliação{totalAvaliacoes !== 1 ? 'ões' : ''})
          </span>
        ) : (
          <span className="rating-sem">Sem avaliações ainda</span>
        )}
        {usuario && !jaAvaliou && (
          <button className="btn-avaliar" onClick={() => setShowForm(!showForm)}>Avaliar</button>
        )}
        {usuario && jaAvaliou && <span className="ja-avaliou">✅ Você avaliou</span>}
      </div>

      {showForm && (
        <div className="avaliacao-form">
          <Estrelas nota={nota} onRate={setNota} />
          <input
            placeholder="Comentário (opcional)"
            value={comentario}
            onChange={e => setComentario(e.target.value)}
            className="avaliacao-input"
          />
          <button onClick={handleAvaliar} className="btn btn-primary btn-sm" disabled={!nota || enviando}>
            {enviando ? 'Enviando...' : 'Enviar avaliação'}
          </button>
        </div>
      )}

      <div className="hospital-card-actions">
        <a href={`https://www.google.com/maps?q=${hospital.latitude},${hospital.longitude}`} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
          Ver no mapa
        </a>
        <Link to={`/hospitais/${id}`} className="btn btn-outline btn-sm">
          <FaInfoCircle /> Detalhes
        </Link>

      </div>
    </div>
  )
}
