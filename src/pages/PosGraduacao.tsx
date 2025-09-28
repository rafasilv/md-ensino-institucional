import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { GraduationCap, Clock, Users, Award, BookOpen, CheckCircle } from 'lucide-react'

export default function PosGraduacao() {
  const cursos = [
    {
      titulo: "Cardiologia Clínica",
      duracao: "18 meses",
      modalidade: "Presencial",
      descricao: "Especialização completa em cardiologia com foco em diagnóstico e tratamento",
      beneficios: ["Certificação reconhecida pelo MEC", "Professores especialistas", "Estágio supervisionado"]
    },
    {
      titulo: "Neurologia",
      duracao: "24 meses",
      modalidade: "Híbrida",
      descricao: "Formação especializada em neurologia com ênfase em casos complexos",
      beneficios: ["Acesso a laboratórios especializados", "Simulações práticas", "Mentoria individual"]
    },
    {
      titulo: "Pediatria",
      duracao: "20 meses",
      modalidade: "Presencial",
      descricao: "Especialização em pediatria com abordagem multidisciplinar",
      beneficios: ["Prática em hospital pediátrico", "Casos clínicos reais", "Certificação internacional"]
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <GraduationCap className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Pós-graduação em Saúde
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Especialize-se com nossos cursos de pós-graduação reconhecidos pelo MEC. 
              Formação completa com professores especialistas e metodologia prática.
            </p>
            <Button size="lg">
              Inscreva-se agora
            </Button>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Por que escolher nossos cursos?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Nossos diferenciais garantem uma formação de excelência
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Reconhecimento MEC</h3>
              <p className="text-muted-foreground">
                Todos os nossos cursos são reconhecidos pelo Ministério da Educação, 
                garantindo validade nacional do seu certificado.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Professores Especialistas</h3>
              <p className="text-muted-foreground">
                Corpo docente formado por doutores e especialistas com vasta experiência 
                clínica e acadêmica.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Metodologia Prática</h3>
              <p className="text-muted-foreground">
                Aprendizado baseado em casos reais, simulações e estágios supervisionados 
                em hospitais parceiros.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cursos */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossos Cursos</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Escolha a especialização que mais se adequa ao seu perfil profissional
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {cursos.map((curso, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>{curso.titulo}</CardTitle>
                  <CardDescription>{curso.descricao}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 mr-2" />
                      Duração: {curso.duracao}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="w-4 h-4 mr-2" />
                      Modalidade: {curso.modalidade}
                    </div>
                  </div>

                  <div className="space-y-2 mb-6">
                    <h4 className="font-semibold">Benefícios:</h4>
                    <ul className="space-y-1">
                      {curso.beneficios.map((beneficio, idx) => (
                        <li key={idx} className="flex items-center text-sm">
                          <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                          {beneficio}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className="w-full">
                    Saiba mais
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Processo de Inscrição */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Como se inscrever</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Processo simples e transparente para sua inscrição
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold">
                1
              </div>
              <h3 className="font-semibold mb-2">Escolha o curso</h3>
              <p className="text-sm text-muted-foreground">
                Selecione a especialização que mais se adequa ao seu perfil
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold">
                2
              </div>
              <h3 className="font-semibold mb-2">Preencha o formulário</h3>
              <p className="text-sm text-muted-foreground">
                Complete os dados solicitados e anexe os documentos necessários
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold">
                3
              </div>
              <h3 className="font-semibold mb-2">Aguarde a análise</h3>
              <p className="text-sm text-muted-foreground">
                Nossa equipe analisará sua documentação e entrará em contato
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold">
                4
              </div>
              <h3 className="font-semibold mb-2">Inicie sua jornada</h3>
              <p className="text-sm text-muted-foreground">
                Após aprovação, você receberá as informações para início das aulas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Pronto para se especializar?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Entre em contato conosco e dê o próximo passo na sua carreira profissional
          </p>
          <Button variant="secondary" size="lg">
            Fale conosco
          </Button>
        </div>
      </section>
    </div>
  )
}
