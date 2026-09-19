import { useState, useEffect, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { FaMapMarkerAlt, FaPhone, FaHospital, FaStar, FaRegStar, FaArrowLeft, FaExternalLinkAlt } from 'react-icons/fa'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { getHospitalById, getAvaliacoes, createAvaliacao } from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import './HospitalDetalhe.css'

function Estrelas({ nota, onRate, readonly }) {
  return (
    <div className="estrelas">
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

export default function HospitalDetalhe() {
  const { id } = useParams()
  const { usuario } = useAuth()
  const [hospital, setHospital] = useState(null)
  const [avaliacoes, setAvaliacoes] = useState([])
  const [loading, setLoading] = useState(true)
  const [nota, setNota] = useState(0)
  const [comentario, setComentario] = useState('')
  const [jaAvaliou, setJaAvaliou] = useState(false)
  const [enviando, setEnviando] = useState(false)

  const carregarAvaliacoes = useCallback(() =>
    getAvaliacoes({ hospitalId: id }).then(r => {
      setAvaliacoes(r.data)
      if (usuario) setJaAvaliou(r.data.some(a => a.usuario_id === usuario.id))
    })
  , [id, usuario])

  useEffect(() => {
    Promise.all([getHospitalById(id), getAvaliacoes({ hospitalId: id })])
      .then(([hRes, aRes]) => {
        setHospital(hRes.data)
        setAvaliacoes(aRes.data)
        if (usuario) setJaAvaliou(aRes.data.some(a => a.usuario_id === usuario.id))
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [id, usuario])

  const handleAvaliar = async () => {
    if (!nota) return
    setEnviando(true)
    try {
      await createAvaliacao({ hospitalId: id, usuarioId: usuario.id, nota, comentario, data: new Date().toISOString() })
      setNota(0)
      setComentario('')
      await carregarAvaliacoes()
      setJaAvaliou(true)
    } catch { /* silencioso */ }
    finally { setEnviando(false) }
  }

  if (loading) return <p className="detalhe-loading">Carregando...</p>
  if (!hospital) return <p className="detalhe-loading">Hospital não encontrado.</p>

  const media = avaliacoes.length
    ? (avaliacoes.reduce((s, a) => s + a.nota, 0) / avaliacoes.length).toFixed(1)
    : null

  return (
    <div className="detalhe-page">
      <div className="container">
        <Link to="/hospitais" className="detalhe-voltar">
          <FaArrowLeft /> Voltar para hospitais
        </Link>

        <div className="detalhe-header">
          <FaHospital className="detalhe-icon" />
          <div>
            <h1>{hospital.nome}</h1>
            <div className="detalhe-badges">
              {hospital.avaliacaoMedia && (
                <span className="detalhe-media">
                  <FaStar style={{ color: '#f59e0b' }} /> {hospital.avaliacaoMedia} ({hospital.totalAvaliacoes} avaliação{hospital.totalAvaliacoes !== 1 ? 'ões' : ''})
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="detalhe-grid">
          <div className="detalhe-info">
            {hospital.descricao && <p className="detalhe-descricao">{hospital.descricao}</p>}

            <div className="detalhe-contato">
              <p><FaMapMarkerAlt /> {hospital.endereco} — {hospital.cidade}/{hospital.estado}</p>
              {hospital.telefone && <p><FaPhone /> {hospital.telefone}</p>}
              {hospital.horarioFuncionamento && <p>🕐 {hospital.horarioFuncionamento}</p>}
              {hospital.website && <p>🌐 <a href={hospital.website} target="_blank" rel="noreferrer">{hospital.website}</a></p>}
            </div>

            {hospital.email && (
              <div className="detalhe-section">
                <h3>Contato</h3>
                <p>📧 {hospital.email}</p>
              </div>
            )}

            <div className="detalhe-acoes">
              <a href={`https://www.google.com/maps/search/?api=1&query=${hospital.latitude},${hospital.longitude}`} target="_blank" rel="noreferrer" className="btn btn-outline">
                <FaExternalLinkAlt /> Ver no Google Maps
              </a>
            </div>
          </div>

          {hospital.latitude && hospital.longitude && (
            <div className="detalhe-mapa">
              <MapContainer center={[hospital.latitude, hospital.longitude]} zoom={15} className="detalhe-map-container" scrollWheelZoom={false}>
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[hospital.latitude, hospital.longitude]}>
                  <Popup>{hospital.nome}</Popup>
                </Marker>
              </MapContainer>
            </div>
          )}
        </div>

        {/* Avaliações */}
        <div className="detalhe-avaliacoes">
          <h2>Avaliações</h2>

          {usuario && !jaAvaliou && (
            <div className="avaliacao-form">
              <p className="avaliacao-form-titulo">Deixe sua avaliação</p>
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

          {!usuario && (
            <p className="avaliacao-login">
              <Link to="/login">Faça login</Link> para avaliar este hospital.
            </p>
          )}

          {usuario && jaAvaliou && (
            <p className="ja-avaliou">✅ Você já avaliou este hospital.</p>
          )}

          {avaliacoes.length === 0 ? (
            <p className="sem-avaliacoes">Nenhuma avaliação ainda. Seja o primeiro!</p>
          ) : (
            <div className="avaliacoes-lista">
              {avaliacoes.map(a => (
                <div key={a.id} className="avaliacao-item">
                  <Estrelas nota={a.nota} readonly />
                  {a.comentario && <p className="avaliacao-comentario">{a.comentario}</p>}
                  <span className="avaliacao-data">{new Date(a.data).toLocaleDateString('pt-BR')}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
