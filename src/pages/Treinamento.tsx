import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BookOpen, Clock, Users, Award, Target, CheckCircle } from 'lucide-react'

export default function Treinamento() {
  const treinamentos = [
    {
      titulo: "Suporte Básico de Vida",
      duracao: "8 horas",
      modalidade: "Presencial",
      descricao: "Treinamento prático em técnicas de reanimação cardiopulmonar",
      beneficios: ["Certificação internacional", "Simulações realísticas", "Material didático"]
    },
    {
      titulo: "Procedimentos Cirúrgicos",
      duracao: "16 horas",
      modalidade: "Presencial",
      descricao: "Capacitação em técnicas cirúrgicas básicas e avançadas",
      beneficios: ["Laboratório especializado", "Instrumental real", "Supervisão especializada"]
    },
    {
      titulo: "Diagnóstico por Imagem",
      duracao: "12 horas",
      modalidade: "Híbrida",
      descricao: "Interpretação de exames de imagem com casos reais",
      beneficios: ["Casos clínicos reais", "Software especializado", "Certificação digital"]
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <BookOpen className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Treinamento Prático
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Capacitação hands-on com simulações realísticas e casos clínicos reais. 
              Desenvolva suas habilidades práticas com a supervisão de especialistas.
            </p>
            <Button size="lg">
              Ver treinamentos disponíveis
            </Button>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Por que escolher nossos treinamentos?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Metodologia prática e inovadora para desenvolvimento de habilidades
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Metodologia Hands-on</h3>
              <p className="text-muted-foreground">
                Aprendizado baseado em prática real com simulações e casos clínicos 
                para desenvolvimento de habilidades técnicas.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Grupos Pequenos</h3>
              <p className="text-muted-foreground">
                Turmas reduzidas garantem atenção individual e supervisão 
                personalizada durante todo o treinamento.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Certificação Reconhecida</h3>
              <p className="text-muted-foreground">
                Certificados reconhecidos nacional e internacionalmente, 
                validando suas competências técnicas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Treinamentos Práticos Disponíveis */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Treinamentos Disponíveis</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Escolha o treinamento que mais se adequa às suas necessidades profissionais
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {treinamentos.map((treinamento, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>{treinamento.titulo}</CardTitle>
                  <CardDescription>{treinamento.descricao}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 mr-2" />
                      Duração: {treinamento.duracao}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="w-4 h-4 mr-2" />
                      Modalidade: {treinamento.modalidade}
                    </div>
                  </div>

                  <div className="space-y-2 mb-6">
                    <h4 className="font-semibold">Inclui:</h4>
                    <ul className="space-y-1">
                      {treinamento.beneficios.map((beneficio, idx) => (
                        <li key={idx} className="flex items-center text-sm">
                          <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                          {beneficio}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className="w-full">
                    Inscrever-se
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Infraestrutura */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Infraestrutura de Ponta
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Nossos treinamentos são realizados em laboratórios especializados 
                equipados com a mais moderna tecnologia e simuladores realísticos.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Simuladores Realísticos</h3>
                    <p className="text-muted-foreground">
                      Equipamentos de última geração para simulações realísticas
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Laboratórios Especializados</h3>
                    <p className="text-muted-foreground">
                      Ambientes preparados para cada tipo de treinamento
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Material Didático</h3>
                    <p className="text-muted-foreground">
                      Recursos educacionais atualizados e especializados
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-muted/30 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Nossos Laboratórios</h3>
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Laboratório de Simulação</h4>
                    <p className="text-sm text-muted-foreground">Simuladores de alta fidelidade</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Sala de Procedimentos</h4>
                    <p className="text-sm text-muted-foreground">Ambiente para treinamento prático</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Centro de Certificação</h4>
                    <p className="text-sm text-muted-foreground">Avaliação e certificação</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Pronto para se capacitar?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Desenvolva suas habilidades práticas com nossos treinamentos especializados
          </p>
          <Button variant="secondary" size="lg">
            Ver agenda de treinamentos
          </Button>
        </div>
      </section>
    </div>
  )
}
