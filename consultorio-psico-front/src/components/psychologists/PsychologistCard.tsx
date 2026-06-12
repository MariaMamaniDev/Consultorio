import { Link } from 'react-router-dom'
import Button from '../ui/Button'

interface Specialty {
  id: string
  name: string
}

interface Psychologist {
  id: string
  slug: string
  firstName: string
  lastName: string
  headline: string
  avatarUrl: string | null
  yearsOfExperience: number
  modality: 'online' | 'presential' | 'both'
  specialties: Specialty[]
  avgRating: number | null
  totalReviews: number
}

interface Props {
  psychologist: Psychologist
}

export default function PsychologistCard({ psychologist: p }: Props) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">

      {/* Header */}
      <div className="flex gap-4 mb-4">

        {/* Avatar */}
        <div className="w-16 h-16 rounded-xl bg-green-100 flex-shrink-0 flex items-center justify-center overflow-hidden">
          {p.avatarUrl ? (
            <img src={p.avatarUrl} alt={`${p.firstName} ${p.lastName}`} className="w-full h-full object-cover" />
          ) : (
            <span className="font-serif text-2xl text-green-700">{p.firstName[0]}</span>
          )}
        </div>

        {/* Nombre y headline */}
        <div className="flex-1 min-w-0">
          <h3 className="font-serif text-base text-green-900 leading-snug">
            {p.firstName} {p.lastName}
          </h3>
          <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{p.headline}</p>

          {/* Rating */}
          {p.avgRating && (
            <div className="flex items-center gap-1 mt-1.5">
              <span className="text-amber-400 text-xs">★</span>
              <span className="text-xs font-medium text-gray-700">{p.avgRating.toFixed(1)}</span>
              <span className="text-xs text-gray-400">({p.totalReviews} reseñas)</span>
            </div>
          )}
        </div>
      </div>

      {/* Especialidades */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {p.specialties.slice(0, 3).map((s) => (
          <span key={s.id} className="text-xs bg-green-50 text-green-700 px-2.5 py-0.5 rounded-full">
            {s.name}
          </span>
        ))}
      </div>

      {/* Meta */}
      <div className="flex items-center gap-4 text-xs text-gray-400 mb-5">
        <span>{p.yearsOfExperience} años de experiencia</span>
        <span>
          {p.modality === 'online' ? 'Online'
            : p.modality === 'presential' ? 'Presencial'
            : 'Online y presencial'}
        </span>
      </div>

      {/* CTA */}
      <Link to={`/psicologos/${p.slug}`} className="block">
        <Button variant="outline" size="sm" className="w-full">
          Ver perfil
        </Button>
      </Link>

    </div>
  )
}