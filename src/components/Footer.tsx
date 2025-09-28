import { Mail, Phone, MapPin } from 'lucide-react'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Logo size="lg" />
            <p className="text-sm text-muted-foreground">
              Especializada em educação médica de excelência, oferecendo cursos de pós-graduação, 
              preceptoria e treinamento prático para profissionais da saúde.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Produtos</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/pos-graduacao" className="hover:text-primary transition-colors">Pós-graduação</a></li>
              <li><a href="/preceptoria" className="hover:text-primary transition-colors">Preceptoria</a></li>
              <li><a href="/treinamento" className="hover:text-primary transition-colors">Treinamento Prático</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Institucional</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Sobre nós</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Professores</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Parcerias</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contato</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Contato</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>(11) 99999-9999</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>contato@mdensino.com.br</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>São Paulo, SP</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 MD Ensino. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
