import { useState, useEffect } from 'react'
import { FaPlus, FaTrash, FaEdit, FaSave, FaTimes } from 'react-icons/fa'
import { getHospitais, createHospital, updateHospital, deleteHospital } from '../../services/api'
import PageHero from '../../components/PageHero/PageHero'
import './AdminHospitais.css'

const VAZIO = {
  nome: '', cidade: '', estado: '', endereco: '', telefone: '',
  tipo: 'SUS', especialidades: '', servicos: '', maps: '',
  lat: '', lng: '', descricao: ''
}

export default function AdminHospitais() {
  const [hospitais, setHospitais] = useState([])
  const [form, setForm] = useState(VAZIO)
  const [editandoId, setEditandoId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [salvando, setSalvando] = useState(false)

  const carregar = () => getHospitais().then(r => setHospitais(r.data)).catch(() => {})

  useEffect(() => { carregar() }, [])

  const abrirNovo = () => { setForm(VAZIO); setEditandoId(null); setShowForm(true) }

  const abrirEditar = (h) => {
    setForm({
      ...VAZIO,
      nome: h.nome,
      cidade: h.cidade,
      estado: h.estado,
      endereco: h.endereco || '',
      telefone: h.telefone || '',
      tipo: h.tipo_atendimento?.includes('SUS') ? 'SUS' : 'Convênio',
      especialidades: Array.isArray(h.especialidades) ? h.especialidades.join(', ') : '',
      servicos: Array.isArray(h.servicos) ? h.servicos.join(', ') : (h.servicos || ''),
      lat: h.latitude || '',
      lng: h.longitude || '',
      descricao: h.descricao || '',
    })
    setEditandoId(h.id)
    setShowForm(true)
  }

  const cancelar = () => { setShowForm(false); setEditandoId(null); setForm(VAZIO) }

  const salvar = async () => {
    if (!form.nome || !form.cidade || !form.estado) return
    setSalvando(true)
    const payload = {
      nome: form.nome,
      cidade: form.cidade,
      estado: form.estado,
      endereco: form.endereco,
      telefone: form.telefone,
      tipo_atendimento: [form.tipo === 'SUS' ? 'SUS' : 'convenio'],
      especialidades: typeof form.especialidades === 'string'
        ? form.especialidades.split(',').map(e => e.trim()).filter(Boolean)
        : form.especialidades,
      servicos: typeof form.servicos === 'string'
        ? form.servicos.split(',').map(s => s.trim()).filter(Boolean)
        : form.servicos,
      latitude: form.lat ? parseFloat(form.lat) : null,
      longitude: form.lng ? parseFloat(form.lng) : null,
      descricao: form.descricao,
      ativo: true,
    }
    try {
      if (editandoId) {
        await updateHospital(editandoId, payload)
      } else {
        await createHospital(payload)
      }
      await carregar()
      cancelar()
    } catch { /* silencioso */ }
    finally { setSalvando(false) }
  }

  const excluir = async (id) => {
    if (!confirm('Excluir este hospital?')) return
    await deleteHospital(id)
    setHospitais(prev => prev.filter(h => h.id !== id))
  }

  const campo = (key, label, placeholder = '', type = 'text') => (
    <div className="ah-campo">
      <label>{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={form[key]}
        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
      />
    </div>
  )

  return (
    <>
      <PageHero titulo="Gerenciar" destaque="Hospitais" subtitulo="Adicione, edite ou remova hospitais da plataforma." />

      <section className="section">
        <div className="container">
          <div className="ah-toolbar">
            <p className="ah-count">{hospitais.length} hospital(is) cadastrado(s)</p>
            <button className="btn btn-primary btn-sm" onClick={abrirNovo}>
              <FaPlus /> Novo hospital
            </button>
          </div>

          {showForm && (
            <div className="ah-form">
              <h3>{editandoId ? 'Editar hospital' : 'Novo hospital'}</h3>
              <div className="ah-form-grid">
                {campo('nome', 'Nome *', 'Nome do hospital')}
                {campo('cidade', 'Cidade *', 'Cidade')}
                {campo('estado', 'Estado *', 'UF (ex: SP)')}
                {campo('endereco', 'Endereço', 'Endereço completo')}
                {campo('telefone', 'Telefone', '(00) 0000-0000')}
                <div className="ah-campo">
                <label>Tipo *</label>
                  <select value={form.tipo} onChange={e => setForm(f => ({ ...f, tipo: e.target.value }))}>
                    <option value="SUS">SUS</option>
                    <option value="Convênio">Convênio</option>
                  </select>
                </div>
                {campo('especialidades', 'Especialidades', 'Mastologia, Oncologia, ...')}
                {campo('servicos', 'Serviços', 'Descrição dos serviços')}
                {campo('maps', 'Link Google Maps', 'https://maps.google.com/...')}
                {campo('lat', 'Latitude', '-23.5558', 'number')}
                {campo('lng', 'Longitude', '-46.6697', 'number')}
              </div>
              <div className="ah-campo ah-campo-full">
              <label>Descrição</label>
                <textarea
                  rows={3}
                  placeholder="Descrição do hospital..."
                  value={form.descricao}
                  onChange={e => setForm(f => ({ ...f, descricao: e.target.value }))}
                />
              </div>
              <div className="ah-form-actions">
                <button className="btn btn-primary btn-sm" onClick={salvar} disabled={salvando}>
                  <FaSave /> {salvando ? 'Salvando...' : 'Salvar'}
                </button>
                <button className="btn btn-outline btn-sm" onClick={cancelar}>
                  <FaTimes /> Cancelar
                </button>
              </div>
            </div>
          )}

          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Cidade/UF</th>
                  <th>Tipo</th>
                  <th>Especialidades</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {hospitais.map(h => (
                  <tr key={h.id}>
                    <td>{h.nome}</td>
                    <td>{h.cidade}/{h.estado}</td>
                    <td><span className={`badge ${h.tipo_atendimento?.includes('SUS') ? 'badge-sus' : 'badge-convenio'}`}>{h.tipo_atendimento?.map(t => t === 'convenio' ? 'Convênio' : t).join('+')}</span></td>
                    <td>{Array.isArray(h.especialidades) ? h.especialidades.join(', ') : h.especialidades}</td>
                    <td>
                      <div className="admin-actions">
                        <button onClick={() => abrirEditar(h)} className="btn-approve" aria-label="Editar">
                          <FaEdit /> Editar
                        </button>
                        <button onClick={() => excluir(h.id)} className="btn-delete" aria-label="Excluir">
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}
