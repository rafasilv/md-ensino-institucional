import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Stethoscope, Clock, Users, Award, MessageCircle, CheckCircle } from 'lucide-react'

export default function Preceptoria() {
  const areas = [
    {
      titulo: "Cardiologia",
      descricao: "Mentoria especializada em cardiologia clínica e intervencionista",
      preceptor: "Dr. João Silva",
      experiencia: "15 anos",
      especialidade: "Cardiologia Intervencionista"
    },
    {
      titulo: "Neurologia",
      descricao: "Orientação em neurologia com foco em casos complexos",
      preceptor: "Dra. Maria Santos",
      experiencia: "12 anos",
      especialidade: "Neurologia Vascular"
    },
    {
      titulo: "Pediatria",
      descricao: "Mentoria em pediatria com abordagem multidisciplinar",
      preceptor: "Dr. Carlos Oliveira",
      experiencia: "18 anos",
      especialidade: "Pediatria Intensiva"
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Stethoscope className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Preceptoria Médica
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Mentoria personalizada com profissionais experientes. Desenvolva suas habilidades 
              clínicas com orientação individual de especialistas renomados.
            </p>
            <Button size="lg">
              Agende sua mentoria
            </Button>
          </div>
        </div>
      </section>

      {/* O que é Preceptoria */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                O que é Preceptoria?
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                A preceptoria é uma modalidade de ensino que oferece mentoria individual 
                com profissionais experientes da área da saúde. É ideal para médicos que 
                desejam se aprofundar em uma especialidade específica ou aprimorar suas 
                habilidades clínicas.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Orientação Personalizada</h3>
                    <p className="text-muted-foreground">
                      Mentoria individual adaptada às suas necessidades e objetivos profissionais
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Experiência Prática</h3>
                    <p className="text-muted-foreground">
                      Acompanhamento em casos reais com supervisão direta do preceptor
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Flexibilidade</h3>
                    <p className="text-muted-foreground">
                      Horários adaptados à sua rotina profissional
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-muted/30 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Benefícios da Preceptoria</h3>
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Networking Profissional</h4>
                    <p className="text-sm text-muted-foreground">Conecte-se com especialistas da área</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Certificação</h4>
                    <p className="text-sm text-muted-foreground">Certificado de participação reconhecido</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <MessageCircle className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Orientação Contínua</h4>
                    <p className="text-sm text-muted-foreground">Suporte durante todo o processo</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Áreas de Atuação */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Áreas de Atuação</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Nossos preceptores são especialistas em diversas áreas da medicina
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {areas.map((area, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>{area.titulo}</CardTitle>
                  <CardDescription>{area.descricao}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="font-semibold mb-2">Preceptor</h4>
                      <p className="text-sm text-muted-foreground">{area.preceptor}</p>
                      <p className="text-sm text-muted-foreground">{area.especialidade}</p>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 mr-2" />
                      Experiência: {area.experiencia}
                    </div>
                  </div>

                  <Button className="w-full">
                    Conhecer preceptor
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Como funciona</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Processo simples e transparente para iniciar sua mentoria
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold">
                1
              </div>
              <h3 className="font-semibold mb-2">Escolha a área</h3>
              <p className="text-sm text-muted-foreground">
                Selecione a especialidade que deseja desenvolver
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold">
                2
              </div>
              <h3 className="font-semibold mb-2">Agende uma conversa</h3>
              <p className="text-sm text-muted-foreground">
                Converse com o preceptor para alinhar expectativas
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold">
                3
              </div>
              <h3 className="font-semibold mb-2">Defina o cronograma</h3>
              <p className="text-sm text-muted-foreground">
                Estabeleça horários e objetivos da mentoria
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold">
                4
              </div>
              <h3 className="font-semibold mb-2">Inicie a mentoria</h3>
              <p className="text-sm text-muted-foreground">
                Comece seu desenvolvimento profissional
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Pronto para se desenvolver?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Agende uma conversa com nossos preceptores e dê o próximo passo na sua carreira
          </p>
          <Button variant="secondary" size="lg">
            Agendar conversa
          </Button>
        </div>
      </section>
    </div>
  )
}
