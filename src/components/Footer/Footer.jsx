import { Link } from 'react-router-dom'
import { FaRibbon, FaInstagram, FaFacebook, FaYoutube, FaHeart } from 'react-icons/fa'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <FaRibbon style={{ color: 'var(--pink-light)', fontSize: '1.4rem' }} aria-hidden="true" />
              <span className="footer-logo-text">BC <span>Awareness</span></span>
            </div>
            <p>Plataforma educativa e institucional dedicada à conscientização sobre o câncer de mama. Informação que salva vidas.</p>
            <div className="footer-social">
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" aria-label="Facebook"><FaFacebook /></a>
              <a href="#" aria-label="YouTube"><FaYoutube /></a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Navegação</h4>
            <ul>
              <li><Link to="/">Início</Link></li>
              <li><Link to="/sobre">Sobre o Câncer</Link></li>
              <li><Link to="/prevencao">Prevenção</Link></li>
              <li><Link to="/hospitais">Hospitais</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/contato">Contato</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Recursos</h4>
            <ul>
              <li><Link to="/faq">Perguntas Frequentes</Link></li>
              <li><Link to="/glossario">Glossário Médico</Link></li>
              <li><Link to="/depoimentos">Depoimentos</Link></li>
              <li><Link to="/teste-risco">Teste de Risco</Link></li>
              <li><a href="mailto:contato@bcawareness.org">contato@bcawareness.org</a></li>
              <li><a href="https://www.inca.gov.br" target="_blank" rel="noreferrer">INCA</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} BC Awareness — Conteúdo informativo, não substitui orientação médica.</p>
          <p>Feito com <FaHeart style={{ color: 'var(--pink-light)', verticalAlign: 'middle', margin: '0 0.2rem' }} aria-hidden="true" /> para a saúde da mulher</p>
        </div>
      </div>
    </footer>
  )
}
