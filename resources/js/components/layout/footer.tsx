import { Link } from '@inertiajs/react'
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <div className="flex gap-0.5">
                  <div className="w-1.5 h-8 bg-blue-500 rounded-sm" />
                  <div className="w-1.5 h-6 bg-blue-500 rounded-sm mt-2" />
                  <div className="w-1.5 h-8 bg-blue-500 rounded-sm" />
                </div>
              </div>
              <span className="font-semibold text-lg">KUBONA</span>
            </Link>
            <p className="text-slate-400 text-sm">
              A plataforma líder em Angola para encontrar e reservar salões para qualquer tipo de evento.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-slate-400 hover:text-blue-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-blue-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-blue-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <Link href="/#" className="hover:text-blue-500 transition-colors">
                  Pesquisar Salões
                </Link>
              </li>
              <li>
                <Link href="/#" className="hover:text-blue-500 transition-colors">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/#" className="hover:text-blue-500 transition-colors">
                  Contacto
                </Link>
              </li>
              <li>
                <Link href="/#" className="hover:text-blue-500 transition-colors">
                  Perguntas Frequentes
                </Link>
              </li>
            </ul>
          </div>

          {/* Venue Types */}
          <div>
            <h4 className="font-semibold mb-4">Tipos de Espaço</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <Link href="/venues?type=conference" className="hover:text-blue-500 transition-colors">
                  Conferências
                </Link>
              </li>
              <li>
                <Link href="/venues?type=wedding" className="hover:text-blue-500 transition-colors">
                  Casamentos
                </Link>
              </li>
              <li>
                <Link href="/venues?type=party" className="hover:text-blue-500 transition-colors">
                  Festas
                </Link>
              </li>
              <li>
                <Link href="/venues?type=corporate" className="hover:text-blue-500 transition-colors">
                  Eventos Corporativos
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3 text-slate-400">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-blue-500" />
                <span>Luanda, Angola</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blue-500" />
                <a href="tel:+351912345678" className="hover:text-blue-500 transition-colors">
                  +244 912 345 678
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-500" />
                <a href="mailto:info@salaoperfeito.pt" className="hover:text-blue-500 transition-colors">
                  kubona@saloes.co.ao
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} KUBONA. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
