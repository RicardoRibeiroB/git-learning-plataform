import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Clock, Target, Trophy, ArrowLeft, Play } from "lucide-react"
import Link from "next/link"

export default function QuizPage() {
  const quizzes = [
    {
      id: 1,
      title: "Git Basics Quiz",
      description: "Test your understanding of fundamental Git concepts and commands",
      module: "Git Fundamentals",
      questions: 10,
      duration: "8 min",
      difficulty: "Beginner",
      completed: true,
      score: 85,
      attempts: 2,
    },
    {
      id: 2,
      title: "Branching & Merging",
      description: "Challenge yourself with Git branching strategies and merge conflict resolution",
      module: "Git Fundamentals",
      questions: 12,
      duration: "10 min",
      difficulty: "Beginner",
      completed: false,
      score: null,
      attempts: 0,
    },
    {
      id: 3,
      title: "GitHub Workflow Quiz",
      description: "Master GitHub features including pull requests, issues, and collaboration",
      module: "GitHub Essentials",
      questions: 15,
      duration: "12 min",
      difficulty: "Intermediate",
      completed: false,
      score: null,
      attempts: 0,
    },
    {
      id: 4,
      title: "Advanced Git Operations",
      description: "Test your knowledge of rebasing, cherry-picking, and advanced Git techniques",
      module: "Advanced Git",
      questions: 18,
      duration: "15 min",
      difficulty: "Advanced",
      completed: false,
      score: null,
      attempts: 0,
      locked: true,
    },
  ]

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-800 border-green-200"
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Advanced":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-primary/10">
      {/* Navigation */}
      <nav className="border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link
                href="/dashboard"
                className="flex items-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Dashboard
              </Link>
              <div className="w-px h-6 bg-border" />
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-poppins font-semibold text-foreground">Quizzes</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-poppins font-bold text-foreground mb-2">Test Your Knowledge</h1>
          <p className="text-muted-foreground text-lg">
            Challenge yourself with interactive quizzes and track your learning progress
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Trophy className="w-6 h-6 text-primary" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">1</div>
              <div className="text-sm text-muted-foreground">Quizzes Completed</div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">85%</div>
              <div className="text-sm text-muted-foreground">Average Score</div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">3</div>
              <div className="text-sm text-muted-foreground">Available Quizzes</div>
            </CardContent>
          </Card>
        </div>

        {/* Quizzes List */}
        <div className="space-y-4">
          {quizzes.map((quiz) => (
            <Card
              key={quiz.id}
              className="border-border/50 bg-card/80 backdrop-blur-sm hover:bg-card/90 transition-all duration-200"
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-xl font-poppins font-semibold text-foreground">{quiz.title}</CardTitle>
                      <Badge className={`text-xs border ${getDifficultyColor(quiz.difficulty)}`} variant="outline">
                        {quiz.difficulty}
                      </Badge>
                      {quiz.completed && (
                        <Badge variant="default" className="text-xs bg-green-100 text-green-800 border-green-200">
                          Completed
                        </Badge>
                      )}
                      {quiz.locked && (
                        <Badge variant="secondary" className="text-xs">
                          Locked
                        </Badge>
                      )}
                    </div>

                    <CardDescription className="text-base mb-3">{quiz.description}</CardDescription>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-4 h-4" />
                        {quiz.module}
                      </span>
                      <span className="flex items-center gap-1">
                        <Target className="w-4 h-4" />
                        {quiz.questions} questions
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {quiz.duration}
                      </span>
                    </div>

                    {quiz.completed && (
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-foreground font-medium">Best Score: {quiz.score}%</span>
                        <span className="text-muted-foreground">Attempts: {quiz.attempts}</span>
                      </div>
                    )}
                  </div>

                  <div className="ml-6">
                    {quiz.locked ? (
                      <Button disabled variant="outline">
                        Locked
                      </Button>
                    ) : (
                      <Link href={`/quiz/${quiz.id}`}>
                        <Button>
                          <Play className="w-4 h-4 mr-2" />
                          {quiz.completed ? "Retake Quiz" : "Start Quiz"}
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
