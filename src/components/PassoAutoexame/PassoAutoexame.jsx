import './PassoAutoexame.css'

export default function PassoAutoexame({ numero, titulo, descricao, icone }) {
  return (
    <div className="passo">
      <div className="passo-numero">{numero}</div>
      <div className="passo-icone">{icone}</div>
      <h4>{titulo}</h4>
      <p>{descricao}</p>
    </div>
  )
}
