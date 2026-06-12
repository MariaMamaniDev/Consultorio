import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { Button } from '../../components/ui'
import { Input } from '../../components/ui'

export default function Login() {
  const { login } = useAuth()
  const navigate   = useNavigate()
  const [role, setRole] = useState<'patient' | 'psychologist'>('patient')
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState<string | null>(null)

  const isPsico = role === 'psychologist'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    try {
      const data = await login(form.email, form.password)
      if (data.user.role === 'psychologist') {
        navigate('/dashboard/psicologo')
      } else {
        navigate('/dashboard/paciente')
      }
    } catch {
      setError('Correo o contraseña incorrectos')
    }
  }

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center px-5 py-16">
      <div className="w-full max-w-sm">

        {/* Logo */}
        <Link to="/" className="font-serif text-2xl flex justify-center mb-8">
          <span className="text-green-800">Consultorio</span>
          <span className="text-amber-700">Psico</span>
        </Link>

        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">

          {/* Toggle rol */}
          <div className="flex bg-stone-100 rounded-full p-1 mb-6">
            {(['patient', 'psychologist'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`flex-1 text-sm py-2 rounded-full transition-all duration-150 font-medium ${
                  role === r
                    ? r === 'patient'
                      ? 'bg-green-800 text-white shadow-sm'
                      : 'bg-amber-700 text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {r === 'patient' ? 'Soy paciente' : 'Soy psicólogo/a'}
              </button>
            ))}
          </div>

          {/* Título */}
          <h1 className="font-serif text-2xl text-green-900 text-center mb-1">
            Bienvenido/a de nuevo
          </h1>
          <p className="text-sm text-gray-500 text-center mb-6">
            {isPsico ? 'Accede a tu cuenta profesional' : 'Accede a tu cuenta'}
          </p>

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Correo electrónico"
              type="email"
              placeholder="tú@email.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />

            <div className="flex flex-col gap-1.5">
              <Input
                label="Contraseña"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-xs text-gray-400 hover:text-gray-600 text-right"
              >
                {showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              </button>
            </div>

            <div className="text-right">
              <Link to="/olvide-contrasena" className="text-xs text-green-700 hover:text-green-800">
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-2.5">
                {error}
              </div>
            )}

            <Button
              type="submit"
              variant={isPsico ? 'secondary' : 'primary'}
              className="w-full justify-center py-3 mt-1"
            >
              {isPsico ? 'Entrar como psicólogo/a' : 'Entrar'}
            </Button>
          </form>

          <p className="text-sm text-center text-gray-500 mt-6">
            ¿Aún no tienes cuenta?{' '}
            <Link to="/registrarse" className="text-green-800 font-medium hover:underline">
              Regístrate gratis
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}