import { useState } from 'react'
import PageHero from '../../components/PageHero/PageHero'
import './Glossario.css'

const LETRAS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

const TERMOS = [
  { id: 1, termo: 'Adenocarcinoma', definicao: 'Tipo de câncer que se origina nas células glandulares. A maioria dos cânceres de mama são adenocarcinomas.', letra: 'A' },
  { id: 2, termo: 'Axila', definicao: 'Região do sovaco. Os linfonodos axilares são analisados para verificar se o câncer se espalhou.', letra: 'A' },
  { id: 3, termo: 'Biópsia', definicao: 'Procedimento para retirar uma amostra de tecido para análise laboratorial e confirmar ou descartar o diagnóstico de câncer.', letra: 'B' },
  { id: 4, termo: 'BRCA1 e BRCA2', definicao: 'Genes que, quando mutados, aumentam significativamente o risco de câncer de mama e ovário. Podem ser identificados por teste genético.', letra: 'B' },
  { id: 5, termo: 'Carcinoma', definicao: 'Tipo de câncer que se origina nas células epiteliais que revestem órgãos e tecidos. A maioria dos cânceres de mama são carcinomas.', letra: 'C' },
  { id: 6, termo: 'Carcinoma ductal in situ', definicao: 'Células cancerígenas confinadas nos ductos mamários, sem invadir tecidos vizinhos. Considerado estágio 0, com excelente prognóstico.', letra: 'C' },
  { id: 7, termo: 'Ductos mamários', definicao: 'Canais que transportam o leite das glândulas mamárias até o mamilo. Muitos cânceres de mama se originam nos ductos.', letra: 'D' },
  { id: 8, termo: 'Estágio', definicao: 'Classificação do câncer de acordo com seu tamanho e extensão, de 0 a IV. Quanto menor o estágio, maior a chance de cura.', letra: 'E' },
  { id: 9, termo: 'Estrogênio', definicao: 'Hormônio feminino que pode estimular o crescimento de alguns tipos de câncer de mama chamados hormônio-receptores positivos.', letra: 'E' },
  { id: 10, termo: 'Hormonioterapia', definicao: 'Tratamento que bloqueia ou reduz a ação de hormônios que estimulam o crescimento do tumor. Indicado para tumores hormônio-receptores positivos.', letra: 'H' },
  { id: 11, termo: 'Imunoterapia', definicao: 'Tratamento que estimula o sistema imunológico do próprio paciente a combater as células cancerígenas.', letra: 'I' },
  { id: 12, termo: 'Linfonodo', definicao: 'Pequenas estruturas do sistema linfático que filtram substâncias nocivas. A análise dos linfonodos axilares indica se o câncer se espalhou.', letra: 'L' },
  { id: 13, termo: 'Lumpectomia', definicao: 'Cirurgia conservadora que remove apenas o tumor e uma margem de tecido saudável ao redor, preservando a mama.', letra: 'L' },
  { id: 14, termo: 'Mamografia', definicao: 'Exame de raios-X das mamas usado para rastreamento e diagnóstico do câncer de mama. Principal método de detecção precoce.', letra: 'M' },
  { id: 15, termo: 'Mastectomia', definicao: 'Cirurgia de remoção total ou parcial da mama. Pode ser simples, radical modificada com remoção de linfonodos ou bilateral.', letra: 'M' },
  { id: 16, termo: 'Mastologia', definicao: 'Especialidade médica dedicada ao estudo, diagnóstico e tratamento das doenças das mamas.', letra: 'M' },
  { id: 17, termo: 'Metástase', definicao: 'Disseminação do câncer para outras partes do corpo além do local de origem, como ossos, pulmões, fígado ou cérebro.', letra: 'M' },
  { id: 18, termo: 'Nódulo', definicao: 'Massa ou caroço palpável na mama. Pode ser benigno como cisto ou fibroadenoma, ou maligno. Todo nódulo deve ser avaliado por um médico.', letra: 'N' },
  { id: 19, termo: 'Oncologia', definicao: 'Especialidade médica dedicada ao estudo, diagnóstico e tratamento do câncer.', letra: 'O' },
  { id: 20, termo: 'Quimioterapia', definicao: 'Tratamento que usa medicamentos para destruir células cancerígenas. Pode ser administrada antes ou após a cirurgia.', letra: 'Q' },
  { id: 21, termo: 'Radioterapia', definicao: 'Tratamento que usa radiação de alta energia para destruir células cancerígenas. Frequentemente usada após cirurgia conservadora.', letra: 'R' },
  { id: 22, termo: 'Receptor hormonal', definicao: 'Proteína nas células tumorais que se liga a hormônios. Tumores receptor-positivos respondem à hormonioterapia.', letra: 'R' },
  { id: 23, termo: 'Tumor benigno', definicao: 'Crescimento anormal de células que não é cancerígeno e não invade tecidos vizinhos nem se espalha para outras partes do corpo.', letra: 'T' },
  { id: 24, termo: 'Ultrassonografia mamária', definicao: 'Exame de imagem que usa ondas sonoras para avaliar as mamas. Complementa a mamografia, especialmente em mamas densas.', letra: 'U' },
]

export default function Glossario() {
  const [termos] = useState(TERMOS)
  const [letraAtiva, setLetraAtiva] = useState('')
  const [busca, setBusca] = useState('')

  const letrasComDados = [...new Set(termos.map(t => t.letra))]

  const filtrados = termos.filter(t => {
    const matchLetra = !letraAtiva || t.letra === letraAtiva
    const matchBusca = !busca || t.termo.toLowerCase().includes(busca.toLowerCase())
    return matchLetra && matchBusca
  })

  const grupos = filtrados.reduce((acc, t) => {
    if (!acc[t.letra]) acc[t.letra] = []
    acc[t.letra].push(t)
    return acc
  }, {})

  return (
    <>
      <PageHero titulo="Glossário" destaque="Médico" subtitulo="Entenda os termos técnicos em linguagem simples e acessível." />

      <section className="section">
        <div className="container">
          <input
            className="faq-search"
            placeholder="Buscar termo..."
            value={busca}
            onChange={e => { setBusca(e.target.value); setLetraAtiva('') }}
            aria-label="Buscar termo no glossário"
          />

          <div className="glossario-letras">
            <button className={`letra-btn ${letraAtiva === '' ? 'active' : ''}`} onClick={() => setLetraAtiva('')}>Todos</button>
            {LETRAS.map(l => (
              <button
                key={l}
                className={`letra-btn ${letraAtiva === l ? 'active' : ''} ${!letrasComDados.includes(l) ? 'disabled' : ''}`}
                onClick={() => letrasComDados.includes(l) && setLetraAtiva(l)}
                disabled={!letrasComDados.includes(l)}
              >
                {l}
              </button>
            ))}
          </div>

          {Object.keys(grupos).sort().map(letra => (
            <div key={letra} className="glossario-grupo">
              <h3 className="glossario-letra">{letra}</h3>
              <div className="glossario-lista">
                {grupos[letra].map(t => (
                  <div key={t.id} className="glossario-item">
                    <h4>{t.termo}</h4>
                    <p>{t.definicao}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {Object.keys(grupos).length === 0 && (
            <p style={{ textAlign: 'center', color: 'var(--gray)', padding: '2rem' }}>Nenhum termo encontrado.</p>
          )}
        </div>
      </section>
    </>
  )
}
