import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { createResultadoRisco } from '../../services/api'
import PageHero from '../../components/PageHero/PageHero'
import './TesteRisco.css'

const perguntas = [
  { id: 'idade', label: 'Qual é a sua faixa etária?', opcoes: [{ label: 'Menos de 30 anos', pontos: 0 }, { label: '30 a 39 anos', pontos: 1 }, { label: '40 a 49 anos', pontos: 2 }, { label: '50 anos ou mais', pontos: 3 }] },
  { id: 'historico', label: 'Você tem histórico familiar de câncer de mama?', opcoes: [{ label: 'Não', pontos: 0 }, { label: 'Parente de 2º grau (avó, tia)', pontos: 2 }, { label: 'Parente de 1º grau (mãe, irmã, filha)', pontos: 4 }] },
  { id: 'mamografia', label: 'Com que frequência você realiza mamografia?', opcoes: [{ label: 'Anualmente', pontos: 0 }, { label: 'A cada 2 anos', pontos: 1 }, { label: 'Raramente ou nunca', pontos: 3 }] },
  { id: 'autoexame', label: 'Você realiza o autoexame das mamas mensalmente?', opcoes: [{ label: 'Sim, todo mês', pontos: 0 }, { label: 'Às vezes', pontos: 1 }, { label: 'Não realizo', pontos: 2 }] },
  { id: 'alcool', label: 'Você consome bebidas alcoólicas?', opcoes: [{ label: 'Não consumo', pontos: 0 }, { label: 'Ocasionalmente', pontos: 1 }, { label: 'Regularmente (3+ vezes/semana)', pontos: 2 }] },
  { id: 'exercicio', label: 'Você pratica atividade física regularmente?', opcoes: [{ label: 'Sim, 3+ vezes por semana', pontos: 0 }, { label: 'Às vezes', pontos: 1 }, { label: 'Raramente ou nunca', pontos: 2 }] },
  { id: 'peso', label: 'Como você avalia seu peso corporal?', opcoes: [{ label: 'Peso saudável', pontos: 0 }, { label: 'Sobrepeso leve', pontos: 1 }, { label: 'Obesidade', pontos: 2 }] },
  { id: 'tabagismo', label: 'Você fuma ou fumou?', opcoes: [{ label: 'Nunca fumei', pontos: 0 }, { label: 'Ex-fumante', pontos: 1 }, { label: 'Fumante atual', pontos: 2 }] },
]

function calcularRisco(respostas) {
  const total = Object.values(respostas).reduce((s, v) => s + v, 0)
  if (total <= 4) return { nivel: 'Baixo', cor: '#2e7d32', bg: '#e8f5e9', orientacao: 'Seu perfil indica risco baixo. Continue com os hábitos saudáveis, realize o autoexame mensalmente e mantenha as consultas e mamografias em dia.' }
  if (total <= 9) return { nivel: 'Moderado', cor: '#e65100', bg: '#fff3e0', orientacao: 'Seu perfil indica risco moderado. Recomendamos consultar um mastologista para avaliação personalizada, intensificar o rastreamento e adotar hábitos mais saudáveis.' }
  return { nivel: 'Alto', cor: '#c62828', bg: '#ffebee', orientacao: 'Seu perfil indica risco elevado. Procure um mastologista ou oncologista o quanto antes para avaliação completa. Não adie seus exames de rastreamento.' }
}

export default function TesteRisco() {
  const { usuario } = useAuth()
  const [respostas, setRespostas] = useState({})
  const [resultado, setResultado] = useState(null)
  const [loading, setLoading] = useState(false)

  const totalPerguntas = perguntas.length
  const respondidas = Object.keys(respostas).length

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (respondidas < totalPerguntas) return
    const calc = calcularRisco(respostas)
    setResultado(calc)
    if (usuario) {
      setLoading(true)
      try {
        await createResultadoRisco({
          usuarioId: usuario.id,
          respostas,
          nivel: calc.nivel,
          data: new Date().toISOString()
        })
      } catch { /* silencioso */ }
      finally { setLoading(false) }
    }
  }

  const reiniciar = () => { setRespostas({}); setResultado(null) }

  return (
    <>
      <PageHero titulo="Teste de" destaque="Risco" subtitulo="Responda às perguntas abaixo para estimar seu nível de risco para o câncer de mama." />

      <section className="section">
        <div className="container">
          <div className="teste-aviso">
            ⚠️ <strong>Atenção:</strong> Este teste é apenas informativo e não substitui avaliação médica profissional. Consulte sempre um especialista.
          </div>

          {!resultado ? (
            <form onSubmit={handleSubmit} className="teste-form">
              <div className="teste-progresso">
                <div className="progresso-bar">
                  <div className="progresso-fill" style={{ width: `${(respondidas / totalPerguntas) * 100}%` }} />
                </div>
                <span>{respondidas}/{totalPerguntas} respondidas</span>
              </div>

              {perguntas.map((p, i) => (
                <div key={p.id} className="teste-pergunta">
                  <h4><span className="p-num">{i + 1}</span> {p.label}</h4>
                  <div className="teste-opcoes">
                    {p.opcoes.map(o => (
                      <label key={o.label} className={`teste-opcao ${respostas[p.id] === o.pontos ? 'selected' : ''}`}>
                        <input
                          type="radio"
                          name={p.id}
                          value={o.pontos}
                          checked={respostas[p.id] === o.pontos}
                          onChange={() => setRespostas({ ...respostas, [p.id]: o.pontos })}
                        />
                        {o.label}
                      </label>
                    ))}
                  </div>
                </div>
              ))}

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '1rem' }}
                disabled={respondidas < totalPerguntas}
              >
                {respondidas < totalPerguntas ? `Responda todas as ${totalPerguntas} perguntas` : 'Ver meu resultado'}
              </button>
            </form>
          ) : (
            <div className="teste-resultado" style={{ borderColor: resultado.cor, background: resultado.bg }}>
              <div className="resultado-nivel" style={{ color: resultado.cor }}>
                Risco {resultado.nivel}
              </div>
              <p className="resultado-orientacao">{resultado.orientacao}</p>
              <div className="resultado-acoes">
                <Link to="/hospitais" className="btn btn-primary">Encontrar hospital</Link>
                <button onClick={reiniciar} className="btn btn-outline">Refazer teste</button>
              </div>
              {!usuario && (
                <p className="resultado-login-hint">
                  <Link to="/login">Faça login</Link> para salvar seu resultado.
                </p>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
