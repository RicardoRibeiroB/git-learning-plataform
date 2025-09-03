import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Users, Award, Play, Code, Database, Palette, Globe } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-primary/10">
      {/* Navigation */}
      <nav className="border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-poppins font-semibold text-foreground">Ricardo Cursos</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/login">
                <Button variant="ghost" className="font-medium">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button className="font-medium">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-poppins font-bold text-foreground mb-6 text-balance">
            Aprenda Tecnologia com
            <span className="text-primary"> Cursos Interativos</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Uma plataforma completa de aprendizado em tecnologia. Desenvolva suas habilidades através de módulos
            práticos, quizzes interativos e projetos do mundo real.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="font-medium text-lg px-8">
                <Play className="w-5 h-5 mr-2" />
                Começar a Aprender
              </Button>
            </Link>
            <Link href="/modules">
              <Button variant="outline" size="lg" className="font-medium text-lg px-8 bg-transparent">
                Ver Cursos
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Course Categories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-poppins font-bold text-foreground mb-4">Áreas de Conhecimento</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore diferentes áreas da tecnologia e desenvolva habilidades essenciais para sua carreira.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/70 transition-colors">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Code className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-poppins text-lg">Programação</CardTitle>
                <CardDescription className="text-sm">Git, GitHub, JavaScript, Python e muito mais</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/70 transition-colors">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-poppins text-lg">Web Development</CardTitle>
                <CardDescription className="text-sm">HTML, CSS, React, Next.js e frameworks modernos</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/70 transition-colors">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Database className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-poppins text-lg">Banco de Dados</CardTitle>
                <CardDescription className="text-sm">SQL, NoSQL, MongoDB e gerenciamento de dados</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/70 transition-colors">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Palette className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-poppins text-lg">Design</CardTitle>
                <CardDescription className="text-sm">UI/UX, Figma, Design Systems e prototipagem</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-poppins font-bold text-foreground mb-4">
              Tudo que você precisa para aprender
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Nossa plataforma combina teoria e prática para garantir um aprendizado completo e efetivo.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-poppins">Módulos Interativos</CardTitle>
                <CardDescription>
                  Aulas passo a passo com vídeos, PDFs e exercícios práticos para desenvolver suas habilidades
                  progressivamente.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-poppins">Comunidade</CardTitle>
                <CardDescription>
                  Conecte-se com outros estudantes, tire dúvidas e compartilhe seu progresso em nossa comunidade.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-poppins">Certificados</CardTitle>
                <CardDescription>
                  Ganhe certificados digitais ao completar os cursos e comprove suas habilidades tecnológicas.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-muted/30 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-poppins font-semibold text-foreground">Ricardo Cursos</span>
          </div>
          <p className="text-muted-foreground">Tornando a tecnologia acessível para todos.</p>
        </div>
      </footer>
    </div>
  )
}
