import { Link } from 'react-router-dom'
import { Button } from '../../components/ui'

export default function Landing() {
  return (
    <div>

      {/* HERO */}
      <section className="bg-stone-50 py-20 px-5 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div className="flex flex-col gap-6">
            <h1 className="font-serif text-4xl md:text-5xl text-green-900 leading-tight">
              Encuentra el psicólogo{' '}
              <span className="italic text-green-700">que necesitas</span>
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              Conectamos pacientes con psicólogos verificados para sesiones virtuales. 
              Sin listas de espera, desde donde estés.
            </p>
            <p className="text-green-800 italic font-serif text-lg border-l-4 border-green-700 pl-4">
              "No estás solo/a en esto. Estás aquí."
            </p>
            <div className="flex gap-3 flex-wrap">
              <Link to="/psicologos">
                <Button variant="primary" size="lg">Ver psicólogos</Button>
              </Link>
              <Link to="/registrarse">
                <Button variant="outline" size="lg">Registrarse gratis</Button>
              </Link>
            </div>
          </div>

          {/* Placeholder imagen */}
          <div className="bg-green-100 rounded-2xl h-80 flex items-center justify-center">
            <p className="text-green-600 text-sm">Ilustración hero</p>
          </div>

        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section id="como-funciona" className="py-20 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-green-900 mb-4">
              ¿Cómo funciona?
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Tres pasos para comenzar tu proceso terapéutico.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { paso: '01', titulo: 'Explora perfiles', descripcion: 'Busca psicólogos por especialidad, disponibilidad y modalidad de atención.' },
              { paso: '02', titulo: 'Agenda tu sesión', descripcion: 'Elige el horario que mejor se adapte a ti y reserva en minutos.' },
              { paso: '03', titulo: 'Comienza tu proceso', descripcion: 'Conéctate desde donde estés y da el primer paso hacia tu bienestar.' },
            ].map((item) => (
              <div key={item.paso} className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
                <p className="font-serif text-4xl text-green-200 mb-4">{item.paso}</p>
                <h3 className="font-serif text-xl text-green-900 mb-2">{item.titulo}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ESPECIALIDADES */}
      <section id="especialidades" className="bg-stone-50 py-20 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-green-900 mb-4">
              Áreas de atención
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Nuestros psicólogos están especializados en diferentes áreas.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'Ansiedad y estrés',
              'Tristeza y depresión',
              'Autoestima e identidad',
              'Problemas en relaciones',
              'Duelo y pérdida',
              'Trauma',
              'Crianza y familia',
              'Trabajo y burnout',
            ].map((especialidad) => (
              <div key={especialidad} className="bg-white border border-gray-100 rounded-xl px-4 py-5 text-center hover:border-green-200 hover:shadow-sm transition-all cursor-pointer">
                <p className="text-sm text-green-800 font-medium">{especialidad}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRIVACIDAD */}
      <section id="privacidad" className="py-20 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-green-900 mb-4">
              Tu privacidad es nuestra prioridad
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { titulo: 'Secreto profesional', descripcion: 'Todo lo que compartes en sesión está protegido por el código de ética del psicólogo.' },
              { titulo: 'Sin juicios', descripcion: 'Un espacio seguro donde puedes ser tú mismo/a sin miedo a ser juzgado/a.' },
              { titulo: 'Tú decides', descripcion: 'Tienes control total sobre tu información y puedes pausar o terminar cuando quieras.' },
              { titulo: 'Psicólogos verificados', descripcion: 'Todos nuestros profesionales están colegiados y verificados por nuestro equipo.' },
            ].map((item) => (
              <div key={item.titulo} className="bg-green-50 rounded-2xl p-6">
                <h3 className="font-serif text-lg text-green-900 mb-2">{item.titulo}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-green-900 py-20 px-5 md:px-10">
        <div className="max-w-7xl mx-auto text-center flex flex-col items-center gap-6">
          <h2 className="font-serif text-3xl md:text-4xl text-white">
            Empieza tu camino hacia el bienestar
          </h2>
          <p className="text-green-300 max-w-lg">
            Da el primer paso hoy. Sin listas de espera, sin compromisos.
          </p>
          <div className="flex gap-3 flex-wrap justify-center">
            <Link to="/psicologos">
              <Button variant="secondary" size="lg">Ver psicólogos</Button>
            </Link>
            <Link to="/registrarse">
              <Button size="lg" className="bg-white text-green-900 hover:bg-green-50">
                Registrarse gratis
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}