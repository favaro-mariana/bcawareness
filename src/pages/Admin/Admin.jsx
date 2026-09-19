import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaUsers, FaHospital, FaEnvelope, FaHeart, FaCalendar, FaTrash, FaCheck, FaTachometerAlt } from 'react-icons/fa'
import { getUsuarios, deleteUsuario, getMensagens, deleteMensagem, getDepoimentos, getDepoimentoById, updateDepoimento, deleteDepoimento, getAgendamentos } from '../../services/api'
import PageHero from '../../components/PageHero/PageHero'
import './Admin.css'

const ABAS = [
  { id: 'dashboard', label: 'Dashboard', icon: <FaTachometerAlt /> },
  { id: 'usuarios', label: 'Usuários', icon: <FaUsers /> },
  { id: 'mensagens', label: 'Mensagens', icon: <FaEnvelope /> },
  { id: 'depoimentos', label: 'Depoimentos', icon: <FaHeart /> },
  { id: 'agendamentos', label: 'Agendamentos', icon: <FaCalendar /> },
]

export default function Admin() {
  const [aba, setAba] = useState('dashboard')
  const [usuarios, setUsuarios] = useState([])
  const [mensagens, setMensagens] = useState([])
  const [depoimentos, setDepoimentos] = useState([])
  const [agendamentos, setAgendamentos] = useState([])

  useEffect(() => {
    getUsuarios().then(r => setUsuarios(r.data)).catch(() => {})
    getMensagens().then(r => setMensagens(r.data)).catch(() => {})
    getDepoimentos().then(r => setDepoimentos(r.data)).catch(() => {})
    getAgendamentos().then(r => setAgendamentos(r.data)).catch(() => {})
  }, [])

  const aprovarDepoimento = async (id) => {
    const { data: dep } = await getDepoimentoById(id)
    await updateDepoimento(id, { ...dep, status: 'APROVADO', usuario: dep.usuario })
    setDepoimentos(prev => prev.map(d => d.id === id ? { ...d, status: 'APROVADO' } : d))
  }

  const removerDepoimento = async (id) => {
    if (!confirm('Excluir este depoimento?')) return
    await deleteDepoimento(id)
    setDepoimentos(prev => prev.filter(d => d.id !== id))
  }

  const removerUsuario = async (id) => {
    if (!confirm('Excluir este usuário?')) return
    await deleteUsuario(id)
    setUsuarios(prev => prev.filter(u => u.id !== id))
  }

  const removerMensagem = async (id) => {
    if (!confirm('Excluir esta mensagem?')) return
    await deleteMensagem(id)
    setMensagens(prev => prev.filter(m => m.id !== id))
  }

  return (
    <>
      <PageHero titulo="Painel" destaque="Administrativo" subtitulo="Gerencie usuários, conteúdo e interações da plataforma." />

      <section className="section">
        <div className="container">
          <div className="admin-layout">
            <aside className="admin-sidebar">
              <h3>⚙️ Admin</h3>
              <ul className="admin-nav">
                {ABAS.map(a => (
                  <li key={a.id}>
                    <button className={aba === a.id ? 'active' : ''} onClick={() => setAba(a.id)}>
                      {a.icon} {a.label}
                    </button>
                  </li>
                ))}
                <li>
                  <Link to="/admin/hospitais" className="admin-nav-link">
                    <FaHospital /> Hospitais
                  </Link>
                </li>
              </ul>
            </aside>

            <div className="admin-content">
              {aba === 'dashboard' && (
                <div>
                  <h2>Dashboard</h2>
                  <div className="admin-stats">
                    <div className="admin-stat"><div className="num">{usuarios.length}</div><div className="lbl">Usuários</div></div>
                    <div className="admin-stat"><div className="num">{mensagens.length}</div><div className="lbl">Mensagens</div></div>
                    <div className="admin-stat"><div className="num">{depoimentos.filter(d => d.status === 'PENDENTE').length}</div><div className="lbl">Dep. Pendentes</div></div>
                    <div className="admin-stat"><div className="num">{agendamentos.length}</div><div className="lbl">Agendamentos</div></div>
                  </div>
                  <p style={{ color: 'var(--gray)', fontSize: '0.95rem' }}>Selecione uma seção no menu lateral para gerenciar os dados.</p>
                </div>
              )}

              {aba === 'usuarios' && (
                <div>
                  <h2>Usuários ({usuarios.length})</h2>
                  <div style={{ overflowX: 'auto' }}>
                    <table className="admin-table">
                      <thead><tr><th>Nome</th><th>E-mail</th><th>Telefone</th><th>Admin</th><th>Ações</th></tr></thead>
                      <tbody>
                        {usuarios.map(u => (
                          <tr key={u.id}>
                            <td>{u.nome}</td>
                            <td>{u.email}</td>
                            <td>{u.telefone || '—'}</td>
                            <td>{u.admin ? '✅' : '—'}</td>
                            <td>
                              <button onClick={() => removerUsuario(u.id)} className="btn-delete" aria-label="Excluir usuário"><FaTrash /></button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {aba === 'mensagens' && (
                <div>
                  <h2>Mensagens de Contato ({mensagens.length})</h2>
                  <div style={{ overflowX: 'auto' }}>
                    <table className="admin-table">
                      <thead><tr><th>Nome</th><th>E-mail</th><th>Assunto</th><th>Mensagem</th><th>Ações</th></tr></thead>
                      <tbody>
                        {mensagens.map(m => (
                          <tr key={m.id}>
                            <td>{m.nome}</td>
                            <td>{m.email}</td>
                            <td>{m.assunto}</td>
                            <td style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.mensagem}</td>
                            <td>
                              <button onClick={() => removerMensagem(m.id)} className="btn-delete" aria-label="Excluir mensagem"><FaTrash /></button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {aba === 'depoimentos' && (
                <div>
                  <h2>Depoimentos ({depoimentos.length})</h2>
                  <div style={{ overflowX: 'auto' }}>
                    <table className="admin-table">
                      <thead><tr><th>Título</th><th>Autor</th><th>Status</th><th>Data</th><th>Ações</th></tr></thead>
                      <tbody>
                        {depoimentos.map(d => (
                          <tr key={d.id}>
                            <td>{d.titulo}</td>
                            <td>{d.usuario?.nome || '—'}</td>
                            <td><span className={`status-badge status-${d.status}`}>{d.status}</span></td>
                            <td>{d.createdAt ? new Date(d.createdAt).toLocaleDateString('pt-BR') : '—'}</td>
                            <td>
                              <div className="admin-actions">
                                {d.status === 'PENDENTE' && (
                                  <button onClick={() => aprovarDepoimento(d.id)} className="btn-approve" aria-label="Aprovar depoimento"><FaCheck /> Aprovar</button>
                                )}
                                <button onClick={() => removerDepoimento(d.id)} className="btn-delete" aria-label="Excluir depoimento"><FaTrash /></button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {aba === 'agendamentos' && (
                <div>
                  <h2>Agendamentos ({agendamentos.length})</h2>
                  <div style={{ overflowX: 'auto' }}>
                    <table className="admin-table">
                      <thead><tr><th>Nome</th><th>Hospital</th><th>Tipo</th><th>Data</th><th>Horário</th></tr></thead>
                      <tbody>
                        {agendamentos.map(a => (
                          <tr key={a.id}>
                            <td>{a.nome}</td>
                            <td>{a.hospitalNome || a.hospital_id}</td>
                            <td>{a.tipoConsulta || a.tipo_consulta}</td>
                            <td>{new Date((a.data || a.data_desejada) + 'T12:00:00').toLocaleDateString('pt-BR')}</td>
                            <td>{a.horario}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
