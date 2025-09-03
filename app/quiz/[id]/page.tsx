"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { CheckCircle, XCircle, ArrowLeft, ArrowRight, Target, Clock } from "lucide-react"
import Link from "next/link"

export default function QuizTakePage({ params }: { params: { id: string } }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({})
  const [showFeedback, setShowFeedback] = useState(false)
  const [quizCompleted, setQuizCompleted] = useState(false)

  const quiz = {
    id: Number.parseInt(params.id),
    title: "Git Basics Quiz",
    description: "Test your understanding of fundamental Git concepts",
    totalQuestions: 5,
    timeLimit: 8,
  }

  const questions = [
    {
      id: 1,
      question: "What is the primary purpose of Git?",
      options: [
        "To create websites",
        "To manage and track changes in source code",
        "To compile programs",
        "To debug applications",
      ],
      correctAnswer: 1,
      explanation:
        "Git is a distributed version control system designed to track changes in source code during software development.",
    },
    {
      id: 2,
      question: "Which command is used to create a new Git repository?",
      options: ["git create", "git init", "git new", "git start"],
      correctAnswer: 1,
      explanation: "The 'git init' command initializes a new Git repository in the current directory.",
    },
    {
      id: 3,
      question: "What does 'git add' do?",
      options: [
        "Commits changes to the repository",
        "Creates a new branch",
        "Stages changes for the next commit",
        "Merges branches together",
      ],
      correctAnswer: 2,
      explanation: "The 'git add' command stages changes, preparing them to be included in the next commit.",
    },
    {
      id: 4,
      question: "Which command shows the current status of your working directory?",
      options: ["git info", "git status", "git check", "git state"],
      correctAnswer: 1,
      explanation: "The 'git status' command displays the state of the working directory and staging area.",
    },
    {
      id: 5,
      question: "What is a Git commit?",
      options: [
        "A way to delete files",
        "A snapshot of changes at a specific point in time",
        "A method to create branches",
        "A tool for merging code",
      ],
      correctAnswer: 1,
      explanation:
        "A Git commit is a snapshot of your repository at a specific point in time, containing all staged changes.",
    },
  ]

  const currentQ = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / quiz.totalQuestions) * 100
  const selectedAnswer = selectedAnswers[currentQuestion]

  const handleAnswerSelect = (value: string) => {
    setSelectedAnswers({ ...selectedAnswers, [currentQuestion]: value })
    setShowFeedback(false)
  }

  const handleSubmitAnswer = () => {
    setShowFeedback(true)
  }

  const handleNextQuestion = () => {
    if (currentQuestion < quiz.totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setShowFeedback(false)
    } else {
      setQuizCompleted(true)
    }
  }

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setShowFeedback(false)
    }
  }

  const calculateScore = () => {
    let correct = 0
    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer.toString()) {
        correct++
      }
    })
    return Math.round((correct / questions.length) * 100)
  }

  if (quizCompleted) {
    const score = calculateScore()
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-primary/10 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl border-border/50 bg-card/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-6">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              {score >= 70 ? (
                <CheckCircle className="w-10 h-10 text-green-500" />
              ) : (
                <XCircle className="w-10 h-10 text-red-500" />
              )}
            </div>
            <CardTitle className="text-2xl font-poppins font-semibold">Quiz Complete!</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">{score}%</div>
              <p className="text-muted-foreground">
                You got{" "}
                {
                  questions.filter((_, index) => selectedAnswers[index] === questions[index].correctAnswer.toString())
                    .length
                }{" "}
                out of {questions.length} questions correct
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/quiz">
                <Button variant="outline">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Quizzes
                </Button>
              </Link>
              <Button onClick={() => window.location.reload()}>Retake Quiz</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-primary/10">
      {/* Navigation */}
      <nav className="border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link
                href="/quiz"
                className="flex items-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                All Quizzes
              </Link>
              <div className="w-px h-6 bg-border" />
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-poppins font-semibold text-foreground">{quiz.title}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{quiz.timeLimit} min</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-foreground">
              Question {currentQuestion + 1} of {quiz.totalQuestions}
            </span>
            <span className="text-sm text-muted-foreground">{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question Card */}
        <Card className="border-border/50 bg-card/80 backdrop-blur-sm mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-poppins font-semibold text-foreground leading-relaxed">
              {currentQ.question}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <RadioGroup value={selectedAnswer} onValueChange={handleAnswerSelect}>
              <div className="space-y-3">
                {currentQ.options.map((option, index) => (
                  <div
                    key={index}
                    className={`flex items-center space-x-3 p-4 rounded-lg border transition-colors ${
                      showFeedback
                        ? index === currentQ.correctAnswer
                          ? "bg-green-50 border-green-200"
                          : selectedAnswer === index.toString() && index !== currentQ.correctAnswer
                            ? "bg-red-50 border-red-200"
                            : "bg-background/50 border-border/50"
                        : selectedAnswer === index.toString()
                          ? "bg-primary/10 border-primary/20"
                          : "bg-background/50 border-border/50 hover:bg-accent/50"
                    }`}
                  >
                    <RadioGroupItem value={index.toString()} id={`option-${index}`} disabled={showFeedback} />
                    <Label htmlFor={`option-${index}`} className="flex-1 text-base cursor-pointer leading-relaxed">
                      {option}
                    </Label>
                    {showFeedback && index === currentQ.correctAnswer && (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    )}
                    {showFeedback && selectedAnswer === index.toString() && index !== currentQ.correctAnswer && (
                      <XCircle className="w-5 h-5 text-red-500" />
                    )}
                  </div>
                ))}
              </div>
            </RadioGroup>

            {showFeedback && (
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-foreground leading-relaxed">
                  <strong>Explanation:</strong> {currentQ.explanation}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={handlePreviousQuestion} disabled={currentQuestion === 0}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          <div className="flex items-center gap-2">
            {!showFeedback ? (
              <Button onClick={handleSubmitAnswer} disabled={!selectedAnswer}>
                Submit Answer
              </Button>
            ) : (
              <Button onClick={handleNextQuestion}>
                {currentQuestion === quiz.totalQuestions - 1 ? "Finish Quiz" : "Next Question"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
