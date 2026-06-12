import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-green-900 text-white">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-16">

        {/* Grid principal */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

          {/* Logo y descripción */}
          <div className="md:col-span-1">
            <p className="font-serif text-xl mb-3">
              <span className="text-white">Consultorio</span>
              <span className="text-amber-400">Psico</span>
            </p>
            <p className="text-green-300 text-sm leading-relaxed">
              Conectamos pacientes con psicólogos verificados para sesiones virtuales en Perú.
            </p>
          </div>

          {/* Plataforma */}
          <div>
            <p className="text-sm font-medium mb-4 text-white">Plataforma</p>
            <ul className="flex flex-col gap-2.5 text-sm text-green-300">
              <li><Link to="/psicologos"    className="hover:text-white transition-colors">Encontrar psicólogo</Link></li>
              <li><Link to="/#como-funciona"className="hover:text-white transition-colors">Cómo funciona</Link></li>
              <li><Link to="/#especialidades"className="hover:text-white transition-colors">Especialidades</Link></li>
            </ul>
          </div>

          {/* Para psicólogos */}
          <div>
            <p className="text-sm font-medium mb-4 text-white">Para psicólogos</p>
            <ul className="flex flex-col gap-2.5 text-sm text-green-300">
              <li><Link to="/registrarse"   className="hover:text-white transition-colors">Únete gratis</Link></li>
              <li><Link to="/#privacidad"   className="hover:text-white transition-colors">Ética y privacidad</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="text-sm font-medium mb-4 text-white">Legal</p>
            <ul className="flex flex-col gap-2.5 text-sm text-green-300">
              <li><Link to="/terminos"      className="hover:text-white transition-colors">Términos de uso</Link></li>
              <li><Link to="/privacidad"    className="hover:text-white transition-colors">Política de privacidad</Link></li>
            </ul>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="border-t border-green-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-green-400 text-xs">
            © {new Date().getFullYear()} ConsultorioPsico. Todos los derechos reservados.
          </p>
          {/* Línea de crisis */}
          <p className="text-green-400 text-xs text-center">
            Si estás en crisis llama al{' '}
            <a href="tel:113" className="text-white font-medium hover:underline">113</a>
            {' '}— Línea de salud mental del Minsa, disponible 24/7.
          </p>
        </div>

      </div>
    </footer>
  )
}