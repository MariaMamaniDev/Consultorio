import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from './hooks/useAuth'
import { Login, Register } from './pages/auth'
import { Landing } from './pages/home'
import { Directory, PsychologistProfile } from './pages/directory'
import { Layout, ProtectedRoute } from './components/layout'
import { PatientDashboard } from './pages/patient'

const queryClient = new QueryClient()

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-2xl text-green-800">{title}</h1>
    </div>
  )
}

function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/psicologos" element={<Directory />} />
        <Route path="/iniciar-sesion" element={<Login />} />
        <Route path="/registrarse" element={<Register />} />
        <Route path="/psicologos/:slug" element={<PsychologistProfile />} />
        <Route path="/dashboard/paciente" element={
          <ProtectedRoute allowedRoles={['patient']}>
            <PatientDashboard />
          </ProtectedRoute>
        } />
        <Route path="/dashboard/psicologo" element={
          <ProtectedRoute allowedRoles={['psychologist']}>
            <PlaceholderPage title="Dashboard Psicólogo" />
          </ProtectedRoute>
        } />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  )
}
