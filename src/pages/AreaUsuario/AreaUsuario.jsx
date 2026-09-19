import { Link } from 'react-router-dom'
import { FaNotesMedical, FaBell, FaUserCircle, FaChartBar } from 'react-icons/fa'
import { useAuth } from '../../context/AuthContext'
import PageHero from '../../components/PageHero/PageHero'
import './AreaUsuario.css'

const menus = [
  { to: '/diario', icon: <FaNotesMedical />, titulo: 'Diário de Saúde', desc: 'Registre e acompanhe seus exames realizados.' },
  { to: '/lembretes', icon: <FaBell />, titulo: 'Lembretes', desc: 'Cadastre lembretes para seus próximos exames.' },
  { to: '/teste-risco', icon: <FaChartBar />, titulo: 'Teste de Risco', desc: 'Avalie seu nível de risco para o câncer de mama.' },
]

export default function AreaUsuario() {
  const { usuario } = useAuth()

  return (
    <>
      <PageHero titulo="Área do" destaque="Usuário" subtitulo={`Bem-vinda, ${usuario?.nome?.split(' ')[0]}! Acesse suas ferramentas personalizadas.`} />

      <section className="section">
        <div className="container">
          <div className="usuario-perfil card">
            <FaUserCircle className="perfil-icon" />
            <div>
              <h3>{usuario?.nome}</h3>
              <p>{usuario?.email}</p>
              {usuario?.planoSaude && <p>Plano: {usuario.planoSaude}</p>}
            </div>
          </div>

          <div className="usuario-grid">
            {menus.map(m => (
              <Link to={m.to} key={m.to} className="usuario-card">
                <div className="usuario-card-icon">{m.icon}</div>
                <h4>{m.titulo}</h4>
                <p>{m.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
