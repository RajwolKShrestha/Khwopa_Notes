import './App.css'
import LoginPage from './components/LoginPage'
import SignUpPage from './components/SignUpPage'
import ForgotPasswordPage from './components/ForgotPasswordPage'
import { Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard/dashboard';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  )
}

export default App
