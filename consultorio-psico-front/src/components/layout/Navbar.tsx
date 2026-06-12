import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../ui/Button'
import { useAuth } from '../../hooks/useAuth'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { isAuthenticated, user, logout } = useAuth()

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="font-serif text-xl font-normal">
          <span className="text-green-800">Consultorio</span>
          <span className="text-amber-700">Psico</span>
        </Link>

        {/* Links desktop */}
        <div className="hidden md:flex items-center gap-7 text-sm text-gray-600">
          <Link to="/#como-funciona" className="hover:text-green-800 transition-colors">Cómo funciona</Link>
          <Link to="/psicologos"     className="hover:text-green-800 transition-colors">Psicólogos</Link>
          <Link to="/#especialidades"className="hover:text-green-800 transition-colors">Especialidades</Link>
          <Link to="/#privacidad"    className="hover:text-green-800 transition-colors">Privacidad</Link>
        </div>

        {/* CTAs desktop */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-gray-600">
                Hola, {user?.patient_profile?.first_name}
              </span>
              <button onClick={logout}>
                <Button variant="outline" size="sm">Cerrar sesión</Button>
              </button>
            </>
          ) : (
            <>
              <Link to="/iniciar-sesion">
                <Button variant="outline" size="sm">Iniciar sesión</Button>
              </Link>
              <Link to="/registrarse">
                <Button variant="primary" size="sm">Registrarse</Button>
              </Link>
            </>
          )}
        </div>

        {/* Hamburger mobile */}
        <button
          className="md:hidden text-gray-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Menu mobile */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-5 py-4 flex flex-col gap-4 text-sm">
          <Link to="/#como-funciona"  onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-green-800">Cómo funciona</Link>
          <Link to="/psicologos"      onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-green-800">Psicólogos</Link>
          <Link to="/#especialidades" onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-green-800">Especialidades</Link>
          <Link to="/#privacidad"     onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-green-800">Privacidad</Link>
          <div className="flex flex-col gap-2 pt-2 border-t border-gray-100">
            <Link to="/iniciar-sesion" onClick={() => setIsOpen(false)}>
              <Button variant="outline" size="sm" className="w-full">Iniciar sesión</Button>
            </Link>
            <Link to="/registrarse" onClick={() => setIsOpen(false)}>
              <Button variant="primary" size="sm" className="w-full">Registrarse</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}