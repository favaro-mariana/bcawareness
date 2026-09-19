import { useState, useEffect } from 'react'
import { FaHospital, FaMapMarkerAlt } from 'react-icons/fa'
import { getHospitais, getTiposAtendimento } from '../../services/api'
import { calcularDistancia } from '../../utils/distancia'
import HospitalCard from '../../components/HospitalCard/HospitalCard'
import FiltroHospitais from '../../components/FiltroHospitais/FiltroHospitais'
import MapaHospitais from '../../components/MapaHospitais/MapaHospitais'
import './Hospitais.css'

export default function Hospitais() {
  const [hospitais, setHospitais] = useState([])
  const [tiposMap, setTiposMap] = useState({})
  const [loading, setLoading] = useState(true)
  const [filtros, setFiltros] = useState({ busca: '', estado: '', tipo: '', especialidade: '' })
  const [userPos, setUserPos] = useState(null)
  const [localizando, setLocalizando] = useState(false)
  const [mostrarMapa, setMostrarMapa] = useState(false)

  useEffect(() => {
    getHospitais()
      .then(res => {
        setHospitais(res.data)
        return getTiposAtendimento()
      })
      .then(res => {
        const map = {}
        res.data.forEach(t => {
          if (!map[t.hospital.id]) map[t.hospital.id] = []
          map[t.hospital.id].push(t.tipo)
        })
        setTiposMap(map)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const handleLocalizacao = () => {
    if (!navigator.geolocation) return
    setLocalizando(true)
    navigator.geolocation.getCurrentPosition(
      pos => {
        setUserPos({ lat: pos.coords.latitude, lng: pos.coords.longitude })
        setLocalizando(false)
      },
      () => setLocalizando(false)
    )
  }

  const estados = [...new Set(hospitais.map(h => h.estado))].sort()

  const comDistancia = hospitais.map(h => ({
    ...h,
    distancia: userPos && h.latitude && h.longitude
      ? calcularDistancia(userPos.lat, userPos.lng, h.latitude, h.longitude)
      : null
  }))

  const filtrados = comDistancia
    .filter(h => {
      const busca = filtros.busca.toLowerCase()
      return (
        (!busca || h.nome.toLowerCase().includes(busca) || h.cidade.toLowerCase().includes(busca)) &&
        (!filtros.estado || h.estado === filtros.estado) &&
        (!filtros.tipo || (tiposMap[h.id] || []).includes(filtros.tipo))
      )
    })
    .sort((a, b) => {
      if (a.distancia != null && b.distancia != null) return a.distancia - b.distancia
      return 0
    })

  return (
    <>
      <section className="hospitais-hero">
        <div className="container">
          <h1>Hospitais <span className="pink-text">Especializados</span></h1>
          <p>Encontre centros de referência em mastologia e oncologia em todo o Brasil.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="hospitais-toolbar">
            <FiltroHospitais filtros={filtros} onChange={setFiltros} estados={estados} />
            <div className="hospitais-actions">
              <button
                className="btn btn-outline btn-sm"
                onClick={handleLocalizacao}
                disabled={localizando}
                aria-label="Usar minha localização"
              >
                <FaMapMarkerAlt />
                {localizando ? 'Localizando...' : userPos ? 'Localização ativa' : 'Usar minha localização'}
              </button>
              <button
                className={`btn btn-sm ${mostrarMapa ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setMostrarMapa(v => !v)}
              >
                {mostrarMapa ? 'Ocultar mapa' : 'Ver no mapa'}
              </button>
            </div>
          </div>

          {mostrarMapa && <MapaHospitais hospitais={filtrados} />}

          {loading ? (
            <p style={{ textAlign: 'center', color: 'var(--gray)' }}>Carregando hospitais...</p>
          ) : (
            <>
              <p className="hospitais-count">
                Exibindo <strong>{filtrados.length}</strong> hospital(is)
                {userPos && ' · ordenados por distância'}
              </p>
              <div className="hospitais-grid">
                {filtrados.length > 0 ? (
                  filtrados.map(h => <HospitalCard key={h.id} hospital={h} distancia={h.distancia} tipos={tiposMap[h.id] || []} />)
                ) : (
                  <div className="no-results">
                    <FaHospital />
                    <p>Nenhum hospital encontrado com os filtros selecionados.</p>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
