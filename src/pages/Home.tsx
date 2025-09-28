import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { GraduationCap, Stethoscope, BookOpen, Users, Award, Quote, ChevronDown } from 'lucide-react'
import AnimatedSection from '@/components/AnimatedSection'
import Logo from '@/components/Logo'
import TypewriterText from '@/components/TypewriterText'
import { useState, useEffect } from 'react'

export default function Home() {
  const [showScrollIndicator, setShowScrollIndicator] = useState(true)
  const [showHeroLinks, setShowHeroLinks] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setShowScrollIndicator(scrollY < 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen md:min-h-screen flex items-center overflow-hidden z-50">
        {/* Imagem de fundo */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/assets/hero-background.jpg)',
            transform: 'scale(1.1)'
          }}
        ></div>
        
        
        {/* Overlay simples */}
        <div className="absolute inset-0 bg-black/40 z-20"></div>
        
        {/* Fadeout na borda inferior */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background via-background/80 to-transparent z-25"></div>
        
        {/* Fadeout adicional para transição mais suave */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background/60 to-transparent z-26"></div>
        
        <div className="relative z-30 container mx-auto px-4 py-8 md:py-8 h-full flex flex-col justify-start">
          <AnimatedSection direction="fade" delay={200}>
            <div className="max-w-4xl mx-auto text-center">
                      <div className="mt-16 md:mt-20 mb-16 md:mb-24 flex items-center justify-center gap-1">
                        {/* Logo principal - apenas desktop */}
                        <div className="hidden md:block">
                          <div className="relative">
                            <div className="absolute inset-0 bg-black/30 rounded-full blur-lg scale-110"></div>
                            <div className="relative z-10">
                              <Logo size="5xl" />
                            </div>
                          </div>
                        </div>
                        
                        {/* Logo-texto - sempre visível */}
                        <div className="relative">
                          <div className="absolute inset-0 bg-black/20 rounded-full blur-md scale-105"></div>
                          <div className="relative z-10">
                            <img 
                              src="/assets/logo-texto.png" 
                              alt="MD Ensino Texto" 
                              className="h-20 md:h-32 object-contain"
                            />
                          </div>
                        </div>
                      </div>
              <h1 
                className="text-3xl md:text-5xl font-bold text-white mb-4"
                style={{
                  textShadow: '1px 1px 1px rgba(0,0,0,0.6), -1px -1px 1px rgba(0,0,0,0.6), 1px -1px 1px rgba(0,0,0,0.6), -1px 1px 1px rgba(0,0,0,0.6)'
                }}
              >
                <TypewriterText 
                  text="Capacitando médicos para o mundo real."
                  speed={80}
                  delay={1000}
                  onComplete={() => setShowHeroLinks(true)}
                />
              </h1>
            </div>
          </AnimatedSection>
        </div>
        
        {/* Subtítulo na borda inferior do hero */}
        <div className="absolute bottom-20 left-0 right-0 z-40">
          <div className="container mx-auto px-4 text-center">
            <AnimatedSection direction="fade" delay={500}>
              {/* Links de navegação - apenas mobile */}
              {showHeroLinks && (
                <div className="md:hidden mb-8">
                <div className="flex flex-col space-y-3">
                  <Link
                    to="/pos-graduacao"
                    className="flex items-center justify-center gap-2 text-lg font-semibold text-white hover:text-primary transition-all duration-300 hover:scale-105"
                    style={{
                      textShadow: '2px 2px 4px rgba(0,0,0,0.8), 0 0 8px rgba(0,0,0,0.4)'
                    }}
                  >
                    <GraduationCap className="w-5 h-5" />
                    Pós-graduação
                  </Link>
                  <Link
                    to="/preceptoria"
                    className="flex items-center justify-center gap-2 text-lg font-semibold text-white hover:text-primary transition-all duration-300 hover:scale-105"
                    style={{
                      textShadow: '2px 2px 4px rgba(0,0,0,0.8), 0 0 8px rgba(0,0,0,0.4)'
                    }}
                  >
                    <Stethoscope className="w-5 h-5" />
                    Preceptoria
                  </Link>
                  <Link
                    to="/treinamento"
                    className="flex items-center justify-center gap-2 text-lg font-semibold text-white hover:text-primary transition-all duration-300 hover:scale-105"
                    style={{
                      textShadow: '2px 2px 4px rgba(0,0,0,0.8), 0 0 8px rgba(0,0,0,0.4)'
                    }}
                  >
                    <BookOpen className="w-5 h-5" />
                    Treinamento Prático
                  </Link>
                </div>
              </div>
              )}
              
              {/* Seta indicadora de scroll */}
              {showScrollIndicator && (
                <div className="flex justify-center mt-6">
                  <div className="animate-bounce">
                    <ChevronDown className="w-6 h-6 text-white/80" />
                  </div>
                </div>
              )}
              
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Transformação Section */}
      <section className="pt-32 pb-20 relative z-10 -mt-16">
        <div className="container mx-auto px-4">
          <AnimatedSection direction="up" delay={100}>
            <div className="text-center mb-16">
              <p className="text-3xl md:text-4xl font-bold text-foreground max-w-4xl mx-auto mb-8">
                A faculdade te ensina medicina,<br />
                a gente te ensina a ser médico.
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Transformamos <span className="text-primary">+ de 1000 alunos</span>
              </h2>
              <h3 className="text-2xl md:text-3xl font-bold mb-6 text-primary">
                Diferente de tudo o que você já viu
              </h3>
              <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
                A didática que vai transformar sua prática médica.<br />
                Totalmente focada no que realmente importa no dia a dia do médico.
              </p>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-4">
                A gente te ensina o que a faculdade não te ensinou – como agir de forma prática e eficiente, 
                usando os recursos que você tem em mãos.
              </p>
            </div>
          </AnimatedSection>

          {/* Introdução aos Produtos */}
          <div className="grid md:grid-cols-3 gap-8">
            <AnimatedSection direction="up" delay={200}>
              <Card className="group hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>Pós-graduação</CardTitle>
                  <CardDescription>
                    Especialização completa com certificação reconhecida pelo MEC
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Formação especializada com professores doutores e especialistas. 
                    Certificação reconhecida e metodologia prática focada no dia a dia médico.
                  </p>
                  <Button className="w-full" asChild>
                    <Link to="/pos-graduacao">Saiba mais</Link>
                  </Button>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={400}>
              <Card className="group hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Stethoscope className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>Preceptoria</CardTitle>
                  <CardDescription>
                    Mentoria personalizada com profissionais experientes
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Orientação individual com médicos especialistas. Desenvolva suas habilidades 
                    clínicas com acompanhamento personalizado e flexibilidade de horários.
                  </p>
                  <Button className="w-full" asChild>
                    <Link to="/preceptoria">Saiba mais</Link>
                  </Button>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={600}>
              <Card className="group hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>Treinamento Prático</CardTitle>
                  <CardDescription>
                    Capacitação hands-on com simulações e casos reais
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Aprendizado prático com simulações realísticas e casos clínicos. 
                    Desenvolva suas habilidades técnicas com supervisão especializada.
                  </p>
                  <Button className="w-full" asChild>
                    <Link to="/treinamento">Saiba mais</Link>
                  </Button>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Diferenciais Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <AnimatedSection direction="up" delay={100}>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Diferenciais que impulsionam sua carreira
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Nossa metodologia foi desenvolvida para proporcionar a melhor experiência de aprendizado 
                e preparar você para os desafios da medicina moderna.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatedSection direction="up" delay={200}>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Professores renomados</h3>
                <p className="text-sm text-muted-foreground">
                  Aprenda com médicos especialistas com vasta experiência acadêmica e prática clínica.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={300}>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Turmas reduzidas</h3>
                <p className="text-sm text-muted-foreground">
                  Atendimento personalizado com acompanhamento individual do seu desenvolvimento.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={400}>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Infraestrutura moderna</h3>
                <p className="text-sm text-muted-foreground">
                  Salas de aula e laboratórios equipados com tecnologia de ponta para simulações realistas.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={500}>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Material exclusivo</h3>
                <p className="text-sm text-muted-foreground">
                  Conteúdo atualizado e baseado nas mais recentes evidências científicas da medicina.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={600}>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Plataforma digital</h3>
                <p className="text-sm text-muted-foreground">
                  Acesso ilimitado a vídeos, artigos e exercícios através da nossa plataforma exclusiva.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={700}>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Certificação reconhecida</h3>
                <p className="text-sm text-muted-foreground">
                  Nossos certificados são valorizados e reconhecidos pelo MEC.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Estatísticas Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <AnimatedSection direction="up" delay={200}>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">98%</div>
                <div className="text-lg text-muted-foreground">Taxa de satisfação dos alunos</div>
              </div>
            </AnimatedSection>
            <AnimatedSection direction="up" delay={400}>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">+ de 1100</div>
                <div className="text-lg text-muted-foreground">alunos na plataforma</div>
              </div>
            </AnimatedSection>
            <AnimatedSection direction="up" delay={600}>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">+ de 300</div>
                <div className="text-lg text-muted-foreground">médicos mentorados</div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Conteúdo Exclusivo Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <AnimatedSection direction="up" delay={200}>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Conteúdo exclusivo para o seu desenvolvimento
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Somos a empresa de ensino médico que mais produz materiais gratuitos para apoiar sua jornada. 
                Explore nossa biblioteca de artigos, guias e materiais exclusivos para complementar sua formação.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Depoimentos Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <AnimatedSection direction="up" delay={100}>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                O que dizem nossos alunos
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Conheça as experiências de médicos que transformaram suas carreiras através dos nossos cursos especializados.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatedSection direction="up" delay={200}>
              <Card>
                <CardContent className="p-6">
                  <Quote className="w-8 h-8 text-primary mb-4" />
                  <p className="text-muted-foreground mb-4">
                    "Achei o curso excepcional, com certeza irá acrescentar muito na minha prática em plantões em UTI. 
                    Fundamental para o conhecimento do melhor manejo da Ventilação Mecânica em diferentes situações, 
                    patologias e pacientes."
                  </p>
                  <div className="font-semibold">Julia</div>
                  <div className="text-sm text-muted-foreground">Aluna de Ventilação Mecânica</div>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={300}>
              <Card>
                <CardContent className="p-6">
                  <Quote className="w-8 h-8 text-primary mb-4" />
                  <p className="text-muted-foreground mb-4">
                    "O curso de Imersão é uma proposta inovadora e diferente. A gente está tendo a oportunidade 
                    de dar continuidade ao nosso processo de formação."
                  </p>
                  <div className="font-semibold">Alex</div>
                  <div className="text-sm text-muted-foreground">Aluno do Imersão</div>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={400}>
              <Card>
                <CardContent className="p-6">
                  <Quote className="w-8 h-8 text-primary mb-4" />
                  <p className="text-muted-foreground mb-4">
                    "tô num hospital que é referência de 6 cidades menores, e nossa referência fica a 4 horas de carro, 
                    então muita coisa a gente tem que desenrolar com pouco recurso, mas esse foi o motivo de eu ter 
                    ido pra mentoria e não me arrependo, as aulas são voltadas exatamente pra isso"
                  </p>
                  <div className="font-semibold">Allef Lucas</div>
                  <div className="text-sm text-muted-foreground">Mentorado</div>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={500}>
              <Card>
                <CardContent className="p-6">
                  <Quote className="w-8 h-8 text-primary mb-4" />
                  <p className="text-muted-foreground mb-4">
                    "Eu dou plantão onde tem emergencista. Então, sempre tenho amparo. Mas tem muitas condições mais 
                    complicadas que a gente tem que tratar fora da emergência, que eu tinha muita insegurança. 
                    Aqui ajuda muito a aprender sobre isso."
                  </p>
                  <div className="font-semibold">Gustavo Henrique</div>
                  <div className="text-sm text-muted-foreground">Mentorado</div>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={600}>
              <Card>
                <CardContent className="p-6">
                  <Quote className="w-8 h-8 text-primary mb-4" />
                  <p className="text-muted-foreground mb-4">
                    "É uma imersão muito produtiva, são coisas na prática que a gente não vê na faculdade. 
                    São médicos competentes que passam conhecimento do dia a dia, que ajudam cada vez mais 
                    ao atendimento do paciente."
                  </p>
                  <div className="font-semibold">Aline Borjaille</div>
                  <div className="text-sm text-muted-foreground">Aluna do Imersão</div>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-20">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection direction="fade" delay={200}>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Pronto para dar o próximo passo na sua carreira?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Entre em contato conosco e descubra como podemos ajudá-lo a alcançar seus objetivos
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg">
                Fale conosco
              </Button>
              <Button variant="outline" size="lg" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Ver cursos
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
