import './FiltroHospitais.css'

export default function FiltroHospitais({ filtros, onChange, estados }) {
  return (
    <div className="filtros">
      <input
        type="text"
        placeholder="Buscar por nome ou cidade..."
        value={filtros.busca}
        onChange={(e) => onChange({ ...filtros, busca: e.target.value })}
        className="filtro-input"
        aria-label="Buscar hospital"
      />
      <select
        value={filtros.estado}
        onChange={(e) => onChange({ ...filtros, estado: e.target.value })}
        className="filtro-select"
        aria-label="Filtrar por estado"
      >
        <option value="">Todos os estados</option>
        {estados.map((uf) => (
          <option key={uf} value={uf}>{uf}</option>
        ))}
      </select>
      <select
        value={filtros.tipo}
        onChange={(e) => onChange({ ...filtros, tipo: e.target.value })}
        className="filtro-select"
        aria-label="Filtrar por tipo"
      >
        <option value="">Todos os tipos</option>
        <option value="SUS">SUS</option>
        <option value="CONVENIO">Convênio</option>
      </select>
      <select
        value={filtros.especialidade}
        onChange={(e) => onChange({ ...filtros, especialidade: e.target.value })}
        className="filtro-select"
        aria-label="Filtrar por especialidade"
      >
        <option value="">Todas as especialidades</option>
        <option value="Mastologia">Mastologia</option>
        <option value="Oncologia">Oncologia</option>
        <option value="Mamografia">Mamografia</option>
        <option value="Radioterapia">Radioterapia</option>
        <option value="Quimioterapia">Quimioterapia</option>
      </select>
      {(filtros.busca || filtros.estado || filtros.tipo || filtros.especialidade) && (
        <button
          className="filtro-limpar"
          onClick={() => onChange({ busca: '', estado: '', tipo: '', especialidade: '' })}
          aria-label="Limpar filtros"
        >
          Limpar filtros
        </button>
      )}
    </div>
  )
}
