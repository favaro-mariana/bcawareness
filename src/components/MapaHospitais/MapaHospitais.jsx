import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { Link } from 'react-router-dom'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './MapaHospitais.css'

// Fix ícone padrão do Leaflet com Vite
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

export default function MapaHospitais({ hospitais }) {
  const validos = hospitais.filter(h => h.latitude && h.longitude)
  if (!validos.length) return null

  return (
    <div className="mapa-wrapper">
      <MapContainer
        center={[-15.78, -47.93]}
        zoom={4}
        className="mapa-container"
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {validos.map(h => (
          <Marker key={h.id} position={[h.latitude, h.longitude]}>
            <Popup>
              <div className="mapa-popup">
                <strong>{h.nome}</strong>
                <span>{h.cidade}/{h.estado}</span>
                <span className={`badge ${h.tipo_atendimento?.includes('SUS') ? 'badge-sus' : 'badge-convenio'}`}>
                  {h.tipo_atendimento?.map(t => t === 'convenio' ? 'Convênio' : t).join(' + ')}
                </span>
                <Link to={`/hospitais/${h.id}`}>Ver detalhes →</Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
