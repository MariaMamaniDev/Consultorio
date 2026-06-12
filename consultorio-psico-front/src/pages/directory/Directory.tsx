import { useState } from 'react'
import { PsychologistCard } from '../../components/psychologists'

const MOCK_PSYCHOLOGISTS = [
  {
    id: '1',
    slug: 'ana-garcia',
    firstName: 'Ana',
    lastName: 'García Rivas',
    headline: 'Especialista en ansiedad, duelo y transiciones de vida',
    avatarUrl: null,
    yearsOfExperience: 8,
    modality: 'online' as const,
    specialties: [
      { id: '1', name: 'Ansiedad y estrés' },
      { id: '2', name: 'Duelo y pérdida' },
      { id: '3', name: 'Autoestima' },
    ],
    avgRating: 4.9,
    totalReviews: 48,
  },
  {
    id: '2',
    slug: 'carlos-mendoza',
    firstName: 'Carlos',
    lastName: 'Mendoza López',
    headline: 'Psicólogo clínico con enfoque cognitivo-conductual',
    avatarUrl: null,
    yearsOfExperience: 5,
    modality: 'both' as const,
    specialties: [
      { id: '4', name: 'Depresión' },
      { id: '5', name: 'Trauma' },
    ],
    avgRating: 4.7,
    totalReviews: 32,
  },
  {
    id: '3',
    slug: 'lucia-torres',
    firstName: 'Lucía',
    lastName: 'Torres Vega',
    headline: 'Especialista en relaciones de pareja y familia',
    avatarUrl: null,
    yearsOfExperience: 10,
    modality: 'online' as const,
    specialties: [
      { id: '6', name: 'Relaciones de pareja' },
      { id: '7', name: 'Crianza y familia' },
    ],
    avgRating: 4.8,
    totalReviews: 61,
  },
]

const SPECIALTIES = [
  'Ansiedad y estrés',
  'Depresión',
  'Autoestima',
  'Relaciones de pareja',
  'Duelo y pérdida',
  'Trauma',
  'Crianza y familia',
  'Burnout',
]

export default function Directory() {
  const [search, setSearch]           = useState('')
  const [selectedModality, setModality] = useState('')
  const [selectedSpecialty, setSpecialty] = useState('')

  const filtered = MOCK_PSYCHOLOGISTS.filter((p) => {
    const matchSearch = search === '' ||
      `${p.firstName} ${p.lastName}`.toLowerCase().includes(search.toLowerCase())
    const matchModality = selectedModality === '' || p.modality === selectedModality
    const matchSpecialty = selectedSpecialty === '' ||
      p.specialties.some((s) => s.name === selectedSpecialty)
    return matchSearch && matchModality && matchSpecialty
  })

  return (
    <div className="min-h-screen bg-stone-50">

      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-5 md:px-10 py-10">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-serif text-3xl md:text-4xl text-green-900 mb-2">
            Encuentra tu psicólogo
          </h1>
          <p className="text-gray-500 mb-6">
            Todos nuestros profesionales están verificados y colegiados.
          </p>

          {/* Buscador */}
          <input
            type="text"
            placeholder="Buscar por nombre..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:max-w-md border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-700"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-10 py-10 flex gap-8">

        {/* Sidebar filtros */}
        <aside className="hidden md:block w-56 flex-shrink-0">

          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <p className="text-sm font-medium text-green-900 mb-4">Filtros</p>

            {/* Modalidad */}
            <div className="mb-5">
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-2">Modalidad</p>
              {[
                { value: '', label: 'Todas' },
                { value: 'online', label: 'Online' },
                { value: 'presential', label: 'Presencial' },
                { value: 'both', label: 'Ambas' },
              ].map((opt) => (
                <label key={opt.value} className="flex items-center gap-2 py-1 cursor-pointer">
                  <input
                    type="radio"
                    name="modality"
                    value={opt.value}
                    checked={selectedModality === opt.value}
                    onChange={() => setModality(opt.value)}
                    className="accent-green-700"
                  />
                  <span className="text-sm text-gray-600">{opt.label}</span>
                </label>
              ))}
            </div>

            {/* Especialidad */}
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-2">Especialidad</p>
              <label className="flex items-center gap-2 py-1 cursor-pointer">
                <input
                  type="radio"
                  name="specialty"
                  value=""
                  checked={selectedSpecialty === ''}
                  onChange={() => setSpecialty('')}
                  className="accent-green-700"
                />
                <span className="text-sm text-gray-600">Todas</span>
              </label>
              {SPECIALTIES.map((s) => (
                <label key={s} className="flex items-center gap-2 py-1 cursor-pointer">
                  <input
                    type="radio"
                    name="specialty"
                    value={s}
                    checked={selectedSpecialty === s}
                    onChange={() => setSpecialty(s)}
                    className="accent-green-700"
                  />
                  <span className="text-sm text-gray-600">{s}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Grid de resultados */}
        <div className="flex-1">
          <p className="text-sm text-gray-400 mb-5">
            {filtered.length} psicólogo{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}
          </p>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((p) => (
                <PsychologistCard key={p.id} psychologist={p} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-gray-400">
              <p className="text-lg mb-2">Sin resultados</p>
              <p className="text-sm">Intenta con otros filtros.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}