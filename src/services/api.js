import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

// Hospitais
export const getHospitais = () => api.get('/hospitais')
export const getHospitaisAtivos = () => api.get('/hospitais/ativos')
export const getHospitaisByEstado = (estado) => api.get(`/hospitais/estado/${estado}`)
export const getHospitaisByCidade = (cidade) => api.get(`/hospitais/cidade/${cidade}`)
export const getHospitalById = (id) => api.get(`/hospitais/${id}`)
export const createHospital = (data) => api.post('/hospitais', data)
export const updateHospital = (id, data) => api.put(`/hospitais/${id}`, data)
export const deleteHospital = (id) => api.delete(`/hospitais/${id}`)

// Usuários
export const getUsuarios = () => api.get('/usuarios')
export const getUsuarioById = (id) => api.get(`/usuarios/${id}`)
export const getUsuarioByEmail = (email) => api.get(`/usuarios?email=${email}`)
export const createUsuario = (data) => api.post('/usuarios', data)
export const updateUsuario = (id, data) => api.put(`/usuarios/${id}`, data)
export const deleteUsuario = (id) => api.delete(`/usuarios/${id}`)

// Agendamentos
export const getAgendamentos = () => api.get('/agendamentos')
export const getAgendamentoById = (id) => api.get(`/agendamentos/${id}`)
export const getAgendamentosByUsuario = (usuarioId) => api.get(`/agendamentos/usuario/${usuarioId}`)
export const getAgendamentosByHospital = (hospitalId) => api.get(`/agendamentos/hospital/${hospitalId}`)
export const getAgendamentosByStatus = (status) => api.get(`/agendamentos/status/${status}`) // PENDENTE | CONFIRMADO | CANCELADO
export const createAgendamento = (data) => api.post('/agendamentos', data)
export const updateAgendamento = (id, data) => api.put(`/agendamentos/${id}`, data)
export const deleteAgendamento = (id) => api.delete(`/agendamentos/${id}`)

// Depoimentos
export const getDepoimentos = (params) => api.get('/depoimentos', { params })
export const getDepoimentoById = (id) => api.get(`/depoimentos/${id}`)
export const getDepoimentosByUsuario = (usuarioId) => api.get(`/depoimentos/usuario/${usuarioId}`)
export const getDepoimentosByStatus = (status) => api.get(`/depoimentos/status/${status}`) // PENDENTE | APROVADO | REJEITADO
export const createDepoimento = (data) => api.post('/depoimentos', data)
export const updateDepoimento = (id, data) => api.put(`/depoimentos/${id}`, data)
export const deleteDepoimento = (id) => api.delete(`/depoimentos/${id}`)

// Avaliações
export const getAvaliacoes = () => api.get('/avaliacoes')
export const getAvaliacaoById = (id) => api.get(`/avaliacoes/${id}`)
export const getAvaliacoesByUsuario = (usuarioId) => api.get(`/avaliacoes/usuario/${usuarioId}`)
export const getAvaliacoesByHospital = (hospitalId) => api.get(`/avaliacoes/hospital/${hospitalId}`)
export const createAvaliacao = (data) => api.post('/avaliacoes', data)
export const updateAvaliacao = (id, data) => api.put(`/avaliacoes/${id}`, data)
export const deleteAvaliacao = (id) => api.delete(`/avaliacoes/${id}`)

// Diário de Saúde
export const getDiario = () => api.get('/diario-saude')
export const getDiarioById = (id) => api.get(`/diario-saude/${id}`)
export const getDiarioByUsuario = (usuarioId) => api.get(`/diario-saude/usuario/${usuarioId}`)
export const createDiario = (data) => api.post('/diario-saude', data)
export const updateDiario = (id, data) => api.put(`/diario-saude/${id}`, data)
export const deleteDiario = (id) => api.delete(`/diario-saude/${id}`)

// Lembretes
export const getLembretes = () => api.get('/lembretes')
export const getLembreteById = (id) => api.get(`/lembretes/${id}`)
export const getLembretesByUsuario = (usuarioId) => api.get(`/lembretes/usuario/${usuarioId}`)
export const getLembretesAtivosByUsuario = (usuarioId) => api.get(`/lembretes/usuario/${usuarioId}/ativos`)
export const createLembrete = (data) => api.post('/lembretes', data)
export const updateLembrete = (id, data) => api.put(`/lembretes/${id}`, data)
export const deleteLembrete = (id) => api.delete(`/lembretes/${id}`)

// Mensagens de Contato
export const getMensagens = () => api.get('/mensagens-contato')
export const getMensagemById = (id) => api.get(`/mensagens-contato/${id}`)
export const getMensagensNaoLidas = () => api.get('/mensagens-contato/nao-lidas')
export const createMensagem = (data) => api.post('/mensagens-contato', data)
export const marcarMensagemLida = (id) => api.patch(`/mensagens-contato/${id}/lida`)
export const deleteMensagem = (id) => api.delete(`/mensagens-contato/${id}`)

// Artigos
export const getArtigos = (params) => api.get('/artigos', { params })
export const getArtigoById = (id) => api.get(`/artigos/${id}`)
export const createArtigo = (data) => api.post('/artigos', data)
export const updateArtigo = (id, data) => api.put(`/artigos/${id}`, data)
export const deleteArtigo = (id) => api.delete(`/artigos/${id}`)

// FAQs
export const getFaqs = (params) => api.get('/faq', { params })
export const getFaqById = (id) => api.get(`/faq/${id}`)
export const createFaq = (data) => api.post('/faq', data)
export const updateFaq = (id, data) => api.put(`/faq/${id}`, data)
export const deleteFaq = (id) => api.delete(`/faq/${id}`)

// Resultados de Risco
export const createResultadoRisco = (data) => api.post('/resultados-risco', data)
export const getResultadosRiscoByUsuario = (usuarioId) => api.get(`/resultados-risco/usuario/${usuarioId}`)

// Glossário
export const getGlossario = (params) => api.get('/glossario', { params })
export const getGlossarioById = (id) => api.get(`/glossario/${id}`)
export const createGlossario = (data) => api.post('/glossario', data)
export const updateGlossario = (id, data) => api.put(`/glossario/${id}`, data)
export const deleteGlossario = (id) => api.delete(`/glossario/${id}`)

// Convênios
export const getConvenios = () => api.get('/convenios')
export const getConvenioById = (id) => api.get(`/convenios/${id}`)
export const createConvenio = (data) => api.post('/convenios', data)
export const updateConvenio = (id, data) => api.put(`/convenios/${id}`, data)
export const deleteConvenio = (id) => api.delete(`/convenios/${id}`)

// Especialidades
export const getEspecialidades = () => api.get('/especialidades')
export const getEspecialidadeById = (id) => api.get(`/especialidades/${id}`)
export const createEspecialidade = (data) => api.post('/especialidades', data)
export const updateEspecialidade = (id, data) => api.put(`/especialidades/${id}`, data)
export const deleteEspecialidade = (id) => api.delete(`/especialidades/${id}`)

// Serviços
export const getServicos = () => api.get('/servicos')
export const getServicoById = (id) => api.get(`/servicos/${id}`)
export const createServico = (data) => api.post('/servicos', data)
export const updateServico = (id, data) => api.put(`/servicos/${id}`, data)
export const deleteServico = (id) => api.delete(`/servicos/${id}`)

// Planos de Saúde
export const getPlanos = () => api.get('/planos-saude')
export const getPlanoById = (id) => api.get(`/planos-saude/${id}`)
export const createPlano = (data) => api.post('/planos-saude', data)
export const updatePlano = (id, data) => api.put(`/planos-saude/${id}`, data)
export const deletePlano = (id) => api.delete(`/planos-saude/${id}`)

// Tipos de Atendimento
export const getTiposAtendimento = () => api.get('/tipos-atendimento')
export const getTipoAtendimentoById = (id) => api.get(`/tipos-atendimento/${id}`)
export const createTipoAtendimento = (data) => api.post('/tipos-atendimento', data)
export const updateTipoAtendimento = (id, data) => api.put(`/tipos-atendimento/${id}`, data)
export const deleteTipoAtendimento = (id) => api.delete(`/tipos-atendimento/${id}`)

// Hospital Convênios
export const getHospitalConvenios = () => api.get('/hospital-convenios')
export const getHospitalConvenioById = (id) => api.get(`/hospital-convenios/${id}`)
export const getConveniosByHospital = (hospitalId) => api.get(`/hospital-convenios/hospital/${hospitalId}`)
export const createHospitalConvenio = (data) => api.post('/hospital-convenios', data)
export const deleteHospitalConvenio = (id) => api.delete(`/hospital-convenios/${id}`)

// Hospital Especialidades
export const getHospitalEspecialidades = () => api.get('/hospital-especialidades')
export const getHospitalEspecialidadeById = (id) => api.get(`/hospital-especialidades/${id}`)
export const getEspecialidadesByHospital = (hospitalId) => api.get(`/hospital-especialidades/hospital/${hospitalId}`)
export const createHospitalEspecialidade = (data) => api.post('/hospital-especialidades', data)
export const deleteHospitalEspecialidade = (id) => api.delete(`/hospital-especialidades/${id}`)

// Hospital Serviços
export const getHospitalServicos = () => api.get('/hospital-servicos')
export const getHospitalServicoById = (id) => api.get(`/hospital-servicos/${id}`)
export const getServicosByHospital = (hospitalId) => api.get(`/hospital-servicos/hospital/${hospitalId}`)
export const createHospitalServico = (data) => api.post('/hospital-servicos', data)
export const deleteHospitalServico = (id) => api.delete(`/hospital-servicos/${id}`)

export default api
