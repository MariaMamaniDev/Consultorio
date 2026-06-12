import { Link } from 'react-router-dom'
import { Button } from '../../components/ui'

const MOCK_PSYCHOLOGIST = {
  id: '1',
  slug: 'ana-garcia',
  firstName: 'Ana',
  lastName: 'García Rivas',
  headline: 'Especialista en ansiedad, duelo y transiciones de vida',
  bio: 'Soy psicóloga clínica con más de 8 años de experiencia acompañando a personas en momentos de cambio y dificultad. Mi enfoque es integrativo: combino herramientas cognitivo-conductuales con trabajo en mindfulness para ayudarte a encontrar tu propio camino. Creo firmemente en que cada persona tiene los recursos necesarios para sanar — mi rol es acompañarte a descubrirlos.',
  avatarUrl: null,
  yearsOfExperience: 8,
  modality: 'online' as const,
  registrationNumber: 'CPs-12345',
  specialties: [
    { id: '1', name: 'Ansiedad y estrés' },
    { id: '2', name: 'Duelo y pérdida' },
    { id: '3', name: 'Autoestima e identidad' },
  ],
  languages: ['Español', 'Inglés'],
  sessionRates: [
    { sessionType: 'individual', durationMin: 50, price: 150 },
    { sessionType: 'pareja', durationMin: 60, price: 200 },
  ],
  avgRating: 4.9,
  totalReviews: 48,
  education: [
    { institution: 'Pontificia Universidad Católica del Perú', degree: 'Licenciatura en Psicología', year: '2015' },
    { institution: 'Universidad de Lima', degree: 'Maestría en Psicología Clínica', year: '2018' },
  ],
  reviews: [
    { id: '1', rating: 5, comment: 'Ana es una excelente profesional. Me ayudó muchísimo en un momento muy difícil.', isAnonymous: false, patientName: 'María T.' },
    { id: '2', rating: 5, comment: 'Me sentí escuchada desde la primera sesión. La recomiendo totalmente.', isAnonymous: true, patientName: null },
  ],
}

export default function PsychologistProfile() {
  const p = MOCK_PSYCHOLOGIST

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-5xl mx-auto px-5 md:px-10 py-10">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Columna izquierda */}
          <div className="md:col-span-2 flex flex-col gap-6">

            {/* Header perfil */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <div className="flex gap-5 items-start">

                {/* Avatar */}
                <div className="w-20 h-20 rounded-xl bg-green-100 flex-shrink-0 flex items-center justify-center">
                  {p.avatarUrl ? (
                    <img src={p.avatarUrl} alt={`${p.firstName} ${p.lastName}`} className="w-full h-full object-cover rounded-xl" />
                  ) : (
                    <span className="font-serif text-3xl text-green-700">{p.firstName[0]}</span>
                  )}
                </div>

                <div className="flex-1">
                  <h1 className="font-serif text-2xl text-green-900">
                    {p.firstName} {p.lastName}
                  </h1>
                  <p className="text-gray-500 text-sm mt-1">{p.headline}</p>

                  {/* Rating */}
                  <div className="flex items-center gap-1.5 mt-2">
                    <span className="text-amber-400">★</span>
                    <span className="text-sm font-medium text-gray-700">{p.avgRating.toFixed(1)}</span>
                    <span className="text-sm text-gray-400">({p.totalReviews} reseñas)</span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="text-xs bg-green-50 text-green-700 px-2.5 py-0.5 rounded-full">
                      {p.yearsOfExperience} años de experiencia
                    </span>
                    <span className="text-xs bg-green-50 text-green-700 px-2.5 py-0.5 rounded-full">
                      CPs verificado
                    </span>
                    <span className="text-xs bg-green-50 text-green-700 px-2.5 py-0.5 rounded-full">
                      {p.modality === 'online' ? 'Online' : p.modality === 'presential' ? 'Presencial' : 'Online y presencial'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="font-serif text-xl text-green-900 mb-3">Sobre mí</h2>
              <p className="text-gray-600 text-sm leading-relaxed">{p.bio}</p>
            </div>

            {/* Especialidades */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="font-serif text-xl text-green-900 mb-4">Especialidades</h2>
              <div className="flex flex-wrap gap-2">
                {p.specialties.map((s) => (
                  <span key={s.id} className="text-sm bg-green-50 text-green-700 px-3 py-1 rounded-full">
                    {s.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Formación */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="font-serif text-xl text-green-900 mb-4">Formación</h2>
              <div className="flex flex-col gap-4">
                {p.education.map((e, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-600 mt-1.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-green-900">{e.degree}</p>
                      <p className="text-xs text-gray-500">{e.institution} · {e.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reseñas */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="font-serif text-xl text-green-900 mb-4">
                Reseñas ({p.totalReviews})
              </h2>
              <div className="flex flex-col gap-4">
                {p.reviews.map((r) => (
                  <div key={r.id} className="border-b border-gray-50 pb-4 last:border-0 last:pb-0">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium text-gray-700">
                        {r.isAnonymous ? 'Paciente anónimo/a' : r.patientName}
                      </span>
                      <span className="text-amber-400 text-sm">{'★'.repeat(r.rating)}</span>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">{r.comment}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Columna derecha — Agendar */}
          <div className="flex flex-col gap-4">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm sticky top-24">
              <h2 className="font-serif text-xl text-green-900 mb-4">Agendar sesión</h2>

              {/* Tarifas */}
              <div className="flex flex-col gap-3 mb-6">
                {p.sessionRates.map((rate, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-green-900 capitalize">{rate.sessionType}</p>
                      <p className="text-xs text-gray-400">{rate.durationMin} minutos</p>
                    </div>
                    <p className="text-sm font-medium text-green-800">S/ {rate.price}</p>
                  </div>
                ))}
              </div>

              <Link to={`/agendar/${p.slug}`}>
                <Button variant="primary" className="w-full justify-center py-3">
                  Ver disponibilidad
                </Button>
              </Link>

              {/* Idiomas */}
              <div className="mt-4 pt-4 border-t border-gray-50">
                <p className="text-xs text-gray-400 mb-2">Idiomas</p>
                <div className="flex gap-2 flex-wrap">
                  {p.languages.map((l) => (
                    <span key={l} className="text-xs bg-stone-100 text-gray-600 px-2.5 py-0.5 rounded-full">{l}</span>
                  ))}
                </div>
              </div>

              {/* Colegiatura */}
              <div className="mt-4 pt-4 border-t border-gray-50">
                <p className="text-xs text-gray-400 mb-1">Número de colegiatura</p>
                <p className="text-xs text-green-700 font-medium">{p.registrationNumber}</p>
              </div>
            </div>

            {/* Volver */}
            <Link to="/psicologos" className="text-sm text-gray-400 hover:text-green-800 text-center transition-colors">
              ← Volver al directorio
            </Link>
          </div>

        </div>
      </div>
    </div>
  )
}