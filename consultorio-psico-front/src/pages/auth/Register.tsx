import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../../components/ui'
import { Input } from '../../components/ui'

export default function Register() {
  const [role, setRole] = useState<'patient' | 'psychologist'>('patient')
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    registrationNumber: '',
    ethicsAccepted: false,
  })

  const isPsico = role === 'psychologist'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Register:', { role, ...form })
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
            {isPsico ? 'Únete como psicólogo/a' : 'Crea tu cuenta'}
          </h1>
          <p className="text-sm text-gray-500 text-center mb-6">
            {isPsico ? 'Gratis — sin comisiones por sesión.' : 'Empieza gratis, sin compromisos.'}
          </p>

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Nombre"
                placeholder="Ana"
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                required
              />
              <Input
                label="Apellido"
                placeholder="García"
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                required
              />
            </div>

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
                placeholder="Mínimo 8 caracteres"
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

            {/* Campos solo para psicólogo */}
            {isPsico && (
              <>
                <Input
                  label="Número de colegiatura (CPs)"
                  placeholder="CPs-12345"
                  value={form.registrationNumber}
                  onChange={(e) => setForm({ ...form, registrationNumber: e.target.value })}
                  required
                />

                {/* Aviso verificación */}
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-700">
                  Verificaremos tu colegiatura en 24–48h. Puedes completar tu perfil mientras tanto.
                </div>

                {/* Aceptar código de ética */}
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.ethicsAccepted}
                    onChange={(e) => setForm({ ...form, ethicsAccepted: e.target.checked })}
                    className="mt-0.5 accent-amber-700"
                  />
                  <span className="text-xs text-gray-500">
                    Acepto el{' '}
                    <Link to="/codigo-de-etica" className="text-amber-700 hover:underline">
                      Código de ética
                    </Link>
                    {' '}y los{' '}
                    <Link to="/terminos" className="text-amber-700 hover:underline">
                      Términos de uso
                    </Link>
                  </span>
                </label>
              </>
            )}

            <Button
              type="submit"
              variant={isPsico ? 'secondary' : 'primary'}
              className="w-full justify-center py-3 mt-1"
            >
              {isPsico ? 'Crear mi perfil profesional' : 'Crear mi cuenta gratis'}
            </Button>
          </form>

          <p className="text-sm text-center text-gray-500 mt-6">
            ¿Ya tienes cuenta?{' '}
            <Link to="/iniciar-sesion" className="text-green-800 font-medium hover:underline">
              Iniciar sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}