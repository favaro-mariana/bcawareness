import { FaAppleAlt, FaRunning, FaWineBottle, FaSmoking, FaCheckCircle, FaHandPaper, FaEye, FaSearch, FaUserMd } from 'react-icons/fa'
import PassoAutoexame from '../../components/PassoAutoexame/PassoAutoexame'
import './Prevencao.css'

const habitos = [
  { icon: <FaAppleAlt />, titulo: 'Alimentação saudável', desc: 'Prefira frutas, vegetais, grãos integrais e proteínas magras. Reduza alimentos ultraprocessados e gorduras saturadas.' },
  { icon: <FaRunning />, titulo: 'Exercício físico', desc: 'Pratique ao menos 150 minutos de atividade moderada por semana. O exercício reduz o risco em até 20%.' },
  { icon: <FaWineBottle />, titulo: 'Evite o álcool', desc: 'Mesmo o consumo moderado aumenta o risco. Quanto menos, melhor para a saúde mamária.' },
  { icon: <FaSmoking />, titulo: 'Não fume', desc: 'O tabagismo está associado ao aumento do risco de vários tipos de câncer, incluindo o de mama.' },
]

const passos = [
  { numero: 1, titulo: 'Observação no espelho', descricao: 'De frente ao espelho, com os braços ao longo do corpo, observe o formato, tamanho e aparência das mamas.', icone: <FaEye /> },
  { numero: 2, titulo: 'Braços levantados', descricao: 'Levante os braços acima da cabeça e observe se há alterações na pele, mamilos ou contorno das mamas.', icone: <FaHandPaper /> },
  { numero: 3, titulo: 'Palpação em pé', descricao: 'Com a mão espalmada, palpe toda a mama em movimentos circulares, da axila até o mamilo, em pé.', icone: <FaSearch /> },
  { numero: 4, titulo: 'Palpação deitada', descricao: 'Deitada, com um travesseiro sob o ombro, repita a palpação. Verifique também os mamilos e axilas.', icone: <FaUserMd /> },
]

export default function Prevencao() {
  return (
    <>
      <section className="prevencao-hero">
        <div className="container">
          <h1>Prevenção e <span className="pink-text">Cuidados</span></h1>
          <p>
            Adotar hábitos saudáveis e realizar exames periódicos são as melhores formas de
            reduzir o risco e garantir o diagnóstico precoce do câncer de mama.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Hábitos <span className="pink-text">Saudáveis</span></h2>
          <p className="section-subtitle">Pequenas mudanças no dia a dia fazem grande diferença</p>
          <div className="habitos-grid">
            {habitos.map((h) => (
              <div key={h.titulo} className="habito-card">
                <span className="habito-icon">{h.icon}</span>
                <div>
                  <h4>{h.titulo}</h4>
                  <p>{h.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mamografia-section">
        <div className="container">
          <div className="mamografia-content">
            <div className="mamografia-text">
              <h2>Mamografia e Exames Periódicos</h2>
              <p>
                A mamografia é o principal exame de rastreamento do câncer de mama.
                Ela pode detectar tumores antes mesmo de serem palpáveis.
              </p>
              <ul className="mamografia-list">
                <li><FaCheckCircle /> Mulheres de 40 a 74 anos: mamografia anual</li>
                <li><FaCheckCircle /> Histórico familiar: iniciar antes dos 40 anos</li>
                <li><FaCheckCircle /> Ultrassonografia como complemento</li>
                <li><FaCheckCircle /> Consulta ginecológica anual para todas as idades</li>
                <li><FaCheckCircle /> Exame clínico das mamas pelo médico</li>
              </ul>
            </div>
            <div className="mamografia-card">
              <div className="big-icon">🩻</div>
              <h3>Agende sua mamografia</h3>
              <p>Pelo SUS, mulheres de 50 a 69 anos têm direito à mamografia gratuita a cada 2 anos.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="autoexame" className="section autoexame-section">
        <div className="container">
          <h2 className="section-title">Passo a Passo do <span className="pink-text">Autoexame</span></h2>
          <p className="section-subtitle">Realize mensalmente, de 7 a 10 dias após a menstruação</p>
          <div className="passos-grid">
            {passos.map((p) => (
              <PassoAutoexame key={p.numero} {...p} />
            ))}
          </div>
          <div className="info-box" style={{ marginTop: '2rem', background: 'var(--pink-light)', borderLeft: '4px solid var(--pink)', borderRadius: '0 12px 12px 0', padding: '1.25rem 1.5rem' }}>
            <p style={{ color: 'var(--pink-dark)', margin: 0 }}>
              <strong>Lembre-se:</strong> O autoexame não substitui a mamografia nem o exame clínico médico.
              Qualquer alteração encontrada deve ser comunicada ao seu médico imediatamente.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
