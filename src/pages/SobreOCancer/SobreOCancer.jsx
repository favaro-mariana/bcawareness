import { FaCircle, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa'
import './SobreOCancer.css'

const sintomas = [
  { icon: <FaCircle />, titulo: 'Nódulo ou caroço', desc: 'Massa palpável na mama ou axila, geralmente indolor.' },
  { icon: <FaCircle />, titulo: 'Alteração no formato', desc: 'Mudança no tamanho, forma ou aparência da mama.' },
  { icon: <FaCircle />, titulo: 'Alteração na pele', desc: 'Vermelhidão, descamação, espessamento ou aspecto de casca de laranja.' },
  { icon: <FaCircle />, titulo: 'Alteração no mamilo', desc: 'Inversão, secreção espontânea ou descamação.' },
  { icon: <FaCircle />, titulo: 'Dor persistente', desc: 'Dor localizada que não muda com o ciclo menstrual.' },
  { icon: <FaCircle />, titulo: 'Inchaço', desc: 'Inchaço em parte da mama, mesmo sem nódulo palpável.' },
]

const fatores = [
  'Histórico familiar de câncer de mama',
  'Mutações genéticas (BRCA1 e BRCA2)',
  'Menarca precoce ou menopausa tardia',
  'Primeira gravidez após os 30 anos',
  'Uso prolongado de hormônios',
  'Sobrepeso e obesidade após a menopausa',
  'Consumo de álcool e tabagismo',
  'Sedentarismo',
]

export default function SobreOCancer() {
  return (
    <>
      <section className="sobre-hero">
        <div className="container">
          <h1>Sobre o <span className="pink-text">Câncer de Mama</span></h1>
          <p>
            O câncer de mama é o tipo mais comum entre as mulheres no Brasil e no mundo.
            Conhecer a doença é o primeiro passo para a prevenção e o diagnóstico precoce.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sobre-content">
            <div className="sobre-text">
              <h2>O que é o câncer de mama?</h2>
              <p>
                O câncer de mama ocorre quando células da mama crescem de forma descontrolada,
                formando um tumor maligno. Pode afetar homens e mulheres, mas é muito mais
                frequente nas mulheres.
              </p>
              <p>
                Quando detectado precocemente, as chances de cura chegam a 95%. Por isso,
                o rastreamento regular e o autoexame são fundamentais.
              </p>
              <p>
                Segundo o Instituto Nacional de Câncer (INCA), são estimados mais de 66 mil
                novos casos por ano no Brasil, representando cerca de 30% dos tumores femininos.
              </p>
              <div className="info-box">
                <p>
                  <strong>Importante:</strong> A maioria dos nódulos mamários não é câncer.
                  Porém, qualquer alteração deve ser avaliada por um médico. Não ignore os sinais do seu corpo.
                </p>
              </div>
            </div>

            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--gray-dark)', marginBottom: '1rem' }}>
                Fatores de risco
              </h2>
              <ul className="fatores-list">
                {fatores.map((f) => (
                  <li key={f}><FaCheckCircle /> {f}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--gray-light)' }}>
        <div className="container">
          <h2 className="section-title">Sinais e <span className="pink-text">Sintomas</span></h2>
          <p className="section-subtitle">Fique atenta a qualquer mudança no seu corpo</p>
          <div className="sintomas-grid">
            {sintomas.map((s) => (
              <div key={s.titulo} className="sintoma-card">
                <span className="sintoma-icon"><FaExclamationCircle /></span>
                <div>
                  <h4>{s.titulo}</h4>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
