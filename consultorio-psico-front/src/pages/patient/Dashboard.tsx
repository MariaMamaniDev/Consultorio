import { useAuth } from '../../hooks/useAuth'
import { Link } from 'react-router-dom'
import { Button } from '../../components/ui'

export default function PatientDashboard() {
  const { user } = useAuth()
  const profile = user?.patient_profile

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-5xl mx-auto px-5 md:px-10 py-10">

        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif text-3xl text-green-900">
            Hola, {profile?.first_name} 👋
          </h1>
          <p className="text-gray-500 mt-1">¿Cómo te encuentras hoy?</p>
        </div>

        {/* Cards resumen */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {[
            { label: 'Próxima sesión', value: 'No tienes sesiones', sub: 'agenda una hoy' },
            { label: 'Sesiones completadas', value: '0', sub: 'sesiones en total' },
            { label: 'Psicólogos guardados', value: '0', sub: 'en tu lista' },
          ].map((card) => (
            <div key={card.label} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-2">{card.label}</p>
              <p className="font-serif text-2xl text-green-900">{card.value}</p>
              <p className="text-xs text-gray-400 mt-1">{card.sub}</p>
            </div>
          ))}
        </div>

        {/* CTA buscar psicólogo */}
        <div className="bg-green-900 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
          <div>
            <h2 className="font-serif text-2xl text-white mb-1">
              Encuentra tu psicólogo
            </h2>
            <p className="text-green-300 text-sm">
              Explora perfiles verificados y agenda tu primera sesión.
            </p>
          </div>
          <Link to="/psicologos">
            <Button variant="secondary" size="lg">Ver psicólogos</Button>
          </Link>
        </div>

        {/* Próximas citas */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm mb-6">
          <h2 className="font-serif text-xl text-green-900 mb-4">Próximas citas</h2>
          <div className="text-center py-10 text-gray-400">
            <p className="text-sm">No tienes citas programadas.</p>
            <Link to="/psicologos" className="text-green-700 text-sm hover:underline mt-2 inline-block">
              Agendar una sesión →
            </Link>
          </div>
        </div>

        {/* Historial */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
          <h2 className="font-serif text-xl text-green-900 mb-4">Historial de sesiones</h2>
          <div className="text-center py-10 text-gray-400">
            <p className="text-sm">Aún no tienes sesiones completadas.</p>
          </div>
        </div>

      </div>
    </div>
  )
}
