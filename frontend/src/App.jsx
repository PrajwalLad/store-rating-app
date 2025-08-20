import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/login'
import Stores from './pages/Stores'
import Signup from './pages/Signup'
import { ToastContainer } from 'react-toastify'
import "react-toastify/dist/ReactToastify.css";
import StoreDetail from './pages/StoreDetail'
import OwnerDashboard from './pages/OwnerDashboard'
import AdminDashboard from './pages/AdminDashboard'
import Profile from './pages/Profile'
import Home from './pages/Home'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/stores" element={<Stores />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/stores/:id" element={<StoreDetail />} />
          <Route path="/owner/dashboard" element={<OwnerDashboard />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  )
}

export default App