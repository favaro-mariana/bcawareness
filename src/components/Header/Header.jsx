import { useState, useRef, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { FaBars, FaTimes, FaUserCircle, FaChevronDown } from 'react-icons/fa'
import logo from './logo.png.png'
import { useAuth } from '../../context/AuthContext'
import './Header.css'

const navLinks = [
  { to: '/', label: 'Início' },
  { to: '/sobre', label: 'Sobre o Câncer' },
  { to: '/prevencao', label: 'Prevenção' },
  { to: '/hospitais', label: 'Hospitais' },
  { to: '/blog', label: 'Blog' },
  {
    label: 'Recursos',
    sub: [
      { to: '/faq', label: 'Perguntas Frequentes' },
      { to: '/glossario', label: 'Glossário' },
      { to: '/depoimentos', label: 'Depoimentos' },
      { to: '/teste-risco', label: 'Teste de Risco' },
    ]
  },
  { to: '/contato', label: 'Contato' },
]

export default function Header() {
  const { usuario, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [recursosOpen, setRecursosOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const recursosRef = useRef(null)
  const userRef = useRef(null)

  useEffect(() => {
    const handler = (e) => {
      if (recursosRef.current && !recursosRef.current.contains(e.target)) setRecursosOpen(false)
      if (userRef.current && !userRef.current.contains(e.target)) setUserMenuOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleLogout = () => { logout(); navigate('/'); setMenuOpen(false); setUserMenuOpen(false) }
  const close = () => { setMenuOpen(false); setRecursosOpen(false); setUserMenuOpen(false) }

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo" onClick={close} aria-label="BC Awareness — Página inicial">
          <img src={logo} alt="BC Awareness" className="logo-ribbon" />
          <span className="logo-text">BC <span>Awareness</span></span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`} role="navigation" aria-label="Menu principal">
          {navLinks.map(link => link.sub ? (
            <div key="recursos" className="nav-dropdown" ref={recursosRef}>
              <button
                className={`nav-link dropdown-trigger ${recursosOpen ? 'active' : ''}`}
                onClick={() => setRecursosOpen(!recursosOpen)}
                aria-expanded={recursosOpen}
                aria-haspopup="true"
                aria-label="Recursos — submenu"
              >
                {link.label} <FaChevronDown className={`dropdown-arrow ${recursosOpen ? 'open' : ''}`} aria-hidden="true" />
              </button>
              {recursosOpen && (
                <div className="dropdown-menu" role="menu">
                  {link.sub.map(s => (
                    <NavLink key={s.to} to={s.to} className="dropdown-item" onClick={close} role="menuitem">{s.label}</NavLink>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
              onClick={close}
            >
              {link.label}
            </NavLink>
          ))}

          {usuario ? (
            <div className="user-dropdown" ref={userRef}>
              <button
                className="user-trigger"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                aria-expanded={userMenuOpen}
                aria-haspopup="true"
                aria-label={`Menu do usuário ${usuario.nome.split(' ')[0]}`}
              >
                <FaUserCircle aria-hidden="true" />
                <span>{usuario.nome.split(' ')[0]}</span>
                <FaChevronDown className={`dropdown-arrow ${userMenuOpen ? 'open' : ''}`} aria-hidden="true" />
              </button>
              {userMenuOpen && (
                <div className="dropdown-menu dropdown-right" role="menu">
                  <Link to="/area-usuario" className="dropdown-item" onClick={close} role="menuitem">Minha Área</Link>
                  <Link to="/diario" className="dropdown-item" onClick={close} role="menuitem">Diário de Saúde</Link>
                  <Link to="/lembretes" className="dropdown-item" onClick={close} role="menuitem">Lembretes</Link>
                  {usuario.admin && <Link to="/admin" className="dropdown-item admin-link" onClick={close} role="menuitem">⚙️ Admin</Link>}
                  <button onClick={handleLogout} className="dropdown-logout" role="menuitem" aria-label="Sair da conta">Sair</button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-links">
              <NavLink to="/login" className="nav-link" onClick={close} aria-label="Fazer login">Entrar</NavLink>
              <Link to="/cadastro" className="btn btn-primary btn-sm" onClick={close} aria-label="Criar conta">Cadastre-se</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}
