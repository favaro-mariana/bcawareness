import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import AcessibilidadeWidget from './components/AcessibilidadeWidget/AcessibilidadeWidget'
import PrivateRoute from './components/PrivateRoute/PrivateRoute'

import Home from './pages/Home/Home'
import SobreOCancer from './pages/SobreOCancer/SobreOCancer'
import Prevencao from './pages/Prevencao/Prevencao'
import Hospitais from './pages/Hospitais/Hospitais'
import HospitalDetalhe from './pages/HospitalDetalhe/HospitalDetalhe'
import Contato from './pages/Contato/Contato'
import Cadastro from './pages/Cadastro/Cadastro'
import Login from './pages/Login/Login'
import RecuperarSenha from './pages/RecuperarSenha/RecuperarSenha'

import Blog from './pages/Blog/Blog'
import ArtigoDetalhe from './pages/ArtigoDetalhe/ArtigoDetalhe'
import FAQ from './pages/FAQ/FAQ'
import Glossario from './pages/Glossario/Glossario'
import Depoimentos from './pages/Depoimentos/Depoimentos'
import TesteRisco from './pages/TesteRisco/TesteRisco'

import AreaUsuario from './pages/AreaUsuario/AreaUsuario'
import DiarioSaude from './pages/DiarioSaude/DiarioSaude'
import Lembretes from './pages/Lembretes/Lembretes'
import Admin from './pages/Admin/Admin'
import AdminHospitais from './pages/AdminHospitais/AdminHospitais'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Header />
          <main style={{ flex: 1 }}>
            <Routes>
              {/* Públicas */}
              <Route path="/" element={<Home />} />
              <Route path="/sobre" element={<SobreOCancer />} />
              <Route path="/prevencao" element={<Prevencao />} />
              <Route path="/hospitais" element={<Hospitais />} />
              <Route path="/hospitais/:id" element={<HospitalDetalhe />} />
              <Route path="/contato" element={<Contato />} />
              <Route path="/cadastro" element={<Cadastro />} />
              <Route path="/login" element={<Login />} />
              <Route path="/recuperar-senha" element={<RecuperarSenha />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<ArtigoDetalhe />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/glossario" element={<Glossario />} />
              <Route path="/depoimentos" element={<Depoimentos />} />
              <Route path="/teste-risco" element={<TesteRisco />} />
              {/* Privadas (requer login) */}
              <Route path="/area-usuario" element={<PrivateRoute><AreaUsuario /></PrivateRoute>} />
              <Route path="/diario" element={<PrivateRoute><DiarioSaude /></PrivateRoute>} />
              <Route path="/lembretes" element={<PrivateRoute><Lembretes /></PrivateRoute>} />

              {/* Admin only */}
              <Route path="/admin" element={<PrivateRoute adminOnly><Admin /></PrivateRoute>} />
              <Route path="/admin/hospitais" element={<PrivateRoute adminOnly><AdminHospitais /></PrivateRoute>} />
            </Routes>
          </main>
          <Footer />
          <AcessibilidadeWidget />
        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}
