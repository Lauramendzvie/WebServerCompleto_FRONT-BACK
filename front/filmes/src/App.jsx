import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Cadastro from './pages/Cadastro';

import Home from './pages/Home';
import UserPerfil from './pages/user/Perfil';
import VerFilme1 from './pages/user/VerFilme1';

import AdminHome from './pages/HomeAdm';
import AdminPerfil from './pages/admin/Perfil';
import Adicionar from './pages/admin/Adicionar';
import Editar from './pages/admin/Editar';
import Excluir from './pages/admin/Excluir';

// ROTA PRIVADA PARA USUÁRIO NORMAL
function UserRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("userLogged"));
  if (!user) return <Navigate to="/login" />;
  if (user.tipo !== "usuario") return <Navigate to="/admin" />;
  return children;
}

// ROTA PRIVADA PARA ADMIN
function AdminRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("userLogged"));
  if (!user) return <Navigate to="/login" />;
  if (user.tipo !== "admin") return <Navigate to="/home" />;
  return children;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />

      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />

      <Route
        path="/home"
        element={
          <UserRoute>
            <Home />
          </UserRoute>
        }
      />

      <Route 
        path='/Userperfil'
        element={
          <UserRoute>
            <UserPerfil />
          </UserRoute>
        }
      />

      <Route  path='/filme1' element={ <VerFilme1 /> }/>


      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminHome />
          </AdminRoute>
        }
      />
      <Route
        path='/perfil'
        element={
          <AdminRoute>
            <AdminPerfil />
          </AdminRoute>
        }
      />
      <Route 
        path='/adicionar'
        element={
          <AdminRoute>
            <Adicionar />
          </AdminRoute>
        }
      />
      <Route 
        path='/editar'
        element={
          <AdminRoute>
            <Editar />
          </AdminRoute>
        }
      />
      <Route 
        path='/excluir'
        element={
          <AdminRoute>
            <Excluir />
          </AdminRoute>
        }
      />
    </Routes>
  );
}

export default App;
