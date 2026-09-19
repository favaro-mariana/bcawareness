import { useState, useEffect } from 'react'
import { FaUniversalAccess, FaPlus, FaMinus, FaAdjust, FaTimes, FaMoon, FaSun } from 'react-icons/fa'
import './AcessibilidadeWidget.css'

export default function AcessibilidadeWidget() {
  const [open, setOpen] = useState(false)
  const [fontSize, setFontSize] = useState(() => Number(localStorage.getItem('bc_fontsize') || 100))
  const [highContrast, setHighContrast] = useState(() => localStorage.getItem('bc_contrast') === 'true')
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('bc_dark') === 'true')

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}%`
    localStorage.setItem('bc_fontsize', fontSize)
  }, [fontSize])

  useEffect(() => {
    document.body.classList.toggle('high-contrast', highContrast)
    localStorage.setItem('bc_contrast', highContrast)
  }, [highContrast])

  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode)
    localStorage.setItem('bc_dark', darkMode)
  }, [darkMode])

  const changeFont = (delta) => setFontSize(prev => Math.min(140, Math.max(80, prev + delta)))

  return (
    <div className="acess-widget">
      <button
        className="acess-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Opções de acessibilidade"
        title="Acessibilidade"
      >
        {open ? <FaTimes /> : <FaUniversalAccess />}
      </button>

      {open && (
        <div className="acess-panel" role="dialog" aria-label="Painel de acessibilidade">
          <p className="acess-title">Acessibilidade</p>

          <div className="acess-group">
            <span>Tamanho do texto</span>
            <div className="acess-btns">
              <button onClick={() => changeFont(-10)} aria-label="Diminuir fonte"><FaMinus /></button>
              <span>{fontSize}%</span>
              <button onClick={() => changeFont(10)} aria-label="Aumentar fonte"><FaPlus /></button>
            </div>
          </div>

          <div className="acess-group">
            <span>Alto contraste</span>
            <button
              className={`acess-contrast-btn ${highContrast ? 'active' : ''}`}
              onClick={() => setHighContrast(!highContrast)}
              aria-pressed={highContrast}
              aria-label="Alternar alto contraste"
            >
              <FaAdjust /> {highContrast ? 'Ativado' : 'Desativado'}
            </button>
          </div>

          <div className="acess-group">
            <span>Tema</span>
            <div className="acess-tema-btns">
              <button
                className={`acess-tema-btn ${!darkMode ? 'active' : ''}`}
                onClick={() => setDarkMode(false)}
                aria-pressed={!darkMode}
                aria-label="Modo dia"
              >
                <FaSun /> Dia
              </button>
              <button
                className={`acess-tema-btn ${darkMode ? 'active' : ''}`}
                onClick={() => setDarkMode(true)}
                aria-pressed={darkMode}
                aria-label="Modo noite"
              >
                <FaMoon /> Noite
              </button>
            </div>
          </div>

          <button className="acess-reset" onClick={() => { setFontSize(100); setHighContrast(false); setDarkMode(false) }}>
            Restaurar padrão
          </button>
        </div>
      )}
    </div>
  )
}
