import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  BookOpen,
  Play,
  FileText,
  Video,
  Headphones,
  ExternalLink,
  CheckCircle,
  Clock,
  ArrowLeft,
  ArrowRight,
  Menu,
} from "lucide-react"
import Link from "next/link"

export default function ModulePage({ params }: { params: { id: string } }) {
  const moduleId = Number.parseInt(params.id)

  const module = {
    id: moduleId,
    title: "Git Fundamentals",
    description: "Master the basics of version control with Git",
    progress: 85,
    totalLessons: 8,
    completedLessons: 7,
  }

  const lessons = [
    {
      id: 1,
      title: "What is Version Control?",
      type: "video",
      duration: "12 min",
      completed: true,
      description: "Introduction to version control concepts and why they matter",
    },
    {
      id: 2,
      title: "Installing Git",
      type: "pdf",
      duration: "8 min",
      completed: true,
      description: "Step-by-step guide to installing Git on different operating systems",
    },
    {
      id: 3,
      title: "Your First Repository",
      type: "video",
      duration: "15 min",
      completed: true,
      description: "Creating your first Git repository and understanding the basics",
    },
    {
      id: 4,
      title: "Making Commits",
      type: "video",
      duration: "18 min",
      completed: true,
      description: "Learn how to stage changes and create meaningful commits",
    },
    {
      id: 5,
      title: "Git Commands Cheat Sheet",
      type: "pdf",
      duration: "5 min",
      completed: true,
      description: "Essential Git commands reference guide",
    },
    {
      id: 6,
      title: "Understanding Branches",
      type: "video",
      duration: "22 min",
      completed: true,
      description: "Master Git branching and learn when to use different branch strategies",
    },
    {
      id: 7,
      title: "Merging and Conflicts",
      type: "video",
      duration: "25 min",
      completed: true,
      description: "Handle merge conflicts like a pro and understand different merge strategies",
    },
    {
      id: 8,
      title: "Git Best Practices Podcast",
      type: "audio",
      duration: "30 min",
      completed: false,
      description: "Industry experts discuss Git best practices and common pitfalls",
    },
  ]

  const currentLesson = lessons.find((lesson) => !lesson.completed) || lessons[lessons.length - 1]

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video":
        return <Video className="w-4 h-4" />
      case "pdf":
        return <FileText className="w-4 h-4" />
      case "audio":
        return <Headphones className="w-4 h-4" />
      case "link":
        return <ExternalLink className="w-4 h-4" />
      default:
        return <BookOpen className="w-4 h-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "video":
        return "text-blue-500"
      case "pdf":
        return "text-red-500"
      case "audio":
        return "text-green-500"
      case "link":
        return "text-purple-500"
      default:
        return "text-muted-foreground"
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
                href="/modules"
                className="flex items-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                All Modules
              </Link>
              <div className="w-px h-6 bg-border" />
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-poppins font-semibold text-foreground">{module.title}</span>
              </div>
            </div>
            <Button variant="outline" size="sm">
              <Menu className="w-4 h-4 mr-2" />
              Lessons
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm sticky top-8">
              <CardHeader>
                <CardTitle className="text-lg font-poppins">Module Progress</CardTitle>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Completed</span>
                    <span className="font-medium text-foreground">{module.progress}%</span>
                  </div>
                  <Progress value={module.progress} className="h-2" />
                  <p className="text-sm text-muted-foreground">
                    {module.completedLessons} of {module.totalLessons} lessons
                  </p>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 max-h-96 overflow-y-auto">
                {lessons.map((lesson, index) => (
                  <Link
                    key={lesson.id}
                    href={`/modules/${moduleId}/lessons/${lesson.id}`}
                    className={`block p-3 rounded-lg border transition-colors ${
                      lesson.id === currentLesson.id
                        ? "bg-primary/10 border-primary/20"
                        : "bg-background/50 border-border/50 hover:bg-accent/50"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 ${getTypeColor(lesson.type)}`}>
                        {lesson.completed ? (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        ) : (
                          getTypeIcon(lesson.type)
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {index + 1}. {lesson.title}
                        </p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                          <Clock className="w-3 h-3" />
                          {lesson.duration}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className={getTypeColor(currentLesson.type)}>{getTypeIcon(currentLesson.type)}</div>
                  <Badge variant="outline" className="text-xs capitalize">
                    {currentLesson.type}
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    {currentLesson.duration}
                  </Badge>
                </div>
                <CardTitle className="text-2xl font-poppins font-semibold text-foreground">
                  {currentLesson.title}
                </CardTitle>
                <p className="text-muted-foreground text-base">{currentLesson.description}</p>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Content Area */}
                <div className="bg-muted/30 rounded-lg p-8 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    {getTypeIcon(currentLesson.type)}
                  </div>
                  <h3 className="text-lg font-medium text-foreground mb-2">
                    {currentLesson.type === "video" && "Video Content"}
                    {currentLesson.type === "pdf" && "PDF Document"}
                    {currentLesson.type === "audio" && "Audio Content"}
                    {currentLesson.type === "link" && "External Resource"}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {currentLesson.type === "video" && "Interactive video player would be embedded here"}
                    {currentLesson.type === "pdf" && "PDF viewer would be embedded here"}
                    {currentLesson.type === "audio" && "Audio player would be embedded here"}
                    {currentLesson.type === "link" && "External link content would be displayed here"}
                  </p>
                  <Button>
                    <Play className="w-4 h-4 mr-2" />
                    {currentLesson.type === "video" && "Play Video"}
                    {currentLesson.type === "pdf" && "Open PDF"}
                    {currentLesson.type === "audio" && "Play Audio"}
                    {currentLesson.type === "link" && "Open Link"}
                  </Button>
                </div>

                <Separator />

                {/* Navigation */}
                <div className="flex items-center justify-between">
                  <Button variant="outline" disabled={currentLesson.id === 1}>
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Previous Lesson
                  </Button>

                  <div className="flex items-center gap-2">
                    {!currentLesson.completed && (
                      <Button variant="outline">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Mark Complete
                      </Button>
                    )}
                    <Button disabled={currentLesson.id === lessons.length}>
                      Next Lesson
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
