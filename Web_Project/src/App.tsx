import './App.css'
import LoginPage from './components/LoginPage'
import SignUpPage from './components/SignUpPage'
import ForgotPasswordPage from './components/ForgotPasswordPage'
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
    </Routes>
  )
}

export default App
