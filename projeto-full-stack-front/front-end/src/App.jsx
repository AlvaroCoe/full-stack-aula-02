import { Route, Routes } from 'react-router-dom';
import './App.css';
import Footer from './components/Footer';
import Header from './components/Header';
import CadastroPage from './pages/CadastroPage';
import HomePage from './pages/HomePage';
import ListaUsuarioPage from './pages/ListaUsuarioPage';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <>
      <Header />
      <main>
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/cadastro' element={<CadastroPage />} />
            <Route path='/lista-usuarios' element={<ListaUsuarioPage />} />
          </Routes>
      </main>
      <Footer />
      
      {/* 🌟 MUDANÇA AQUI: Adicionado o container para os balões aparecerem! */}
      <ToastContainer position="top-center" autoClose={3000} />
    </>
  )
}

export default App;