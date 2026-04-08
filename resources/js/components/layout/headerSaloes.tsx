import { useState, useEffect } from 'react'
import { Link } from '@inertiajs/react'
import { Menu, X, Phone, User } from 'lucide-react'
import { Button } from '@/components/ui/button'

const navigation = [
  { name: 'Início', href: '/' },
  { name: 'Explorar', href: '/saloes' },
  { name: 'Contacto', href: '/contact' },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div
        className={`
          transition-all duration-300
          ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'}
        `}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="flex gap-0.5">
                <div className="w-1.5 h-7 bg-amber-600 rounded-sm" />
                <div className="w-1.5 h-5 bg-amber-600 rounded-sm mt-2" />
                <div className="w-1.5 h-7 bg-amber-600 rounded-sm" />
              </div>
              <span className="font-semibold text-lg text-gray-900">
                KUBONA
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href="tel:+351912345678"
                className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
              >
                <Phone className="h-4 w-4" />
                +351 912 345 678
              </a>

              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>

              <Button className="bg-amber-600 hover:bg-amber-700 text-white rounded-lg px-5">
                Reservar
              </Button>
            </div>

            {/* Mobile Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2"
            >
              {mobileOpen ? (
                <X className="h-6 w-6 text-gray-900" />
              ) : (
                <Menu className="h-6 w-6 text-gray-900" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`
            md:hidden transition-all duration-300 overflow-hidden
            ${mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
          `}
        >
          <div className="px-4 pb-6 space-y-4 bg-white border-t">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block text-base font-medium text-gray-700 hover:text-amber-600"
              >
                {item.name}
              </Link>
            ))}

            <div className="pt-4 border-t space-y-3">
              <a
                href="tel:+351912345678"
                className="flex items-center gap-2 text-gray-700"
              >
                <Phone className="h-5 w-5" />
                +351 912 345 678
              </a>

              <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white">
                Reservar salão
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
