import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Clock, Play, Lock, CheckCircle, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function ModulesPage() {
  const modules = [
    {
      id: 1,
      title: "Git Fundamentals",
      description:
        "Master the basics of version control with Git. Learn about repositories, commits, branches, and essential Git commands.",
      progress: 85,
      totalLessons: 8,
      completedLessons: 7,
      duration: "3 hours",
      difficulty: "Beginner",
      status: "in-progress",
      topics: ["Git Basics", "Repositories", "Commits", "Branching"],
    },
    {
      id: 2,
      title: "GitHub Essentials",
      description: "Learn GitHub workflows, collaboration features, pull requests, and project management tools.",
      progress: 45,
      totalLessons: 10,
      completedLessons: 4,
      duration: "4 hours",
      difficulty: "Beginner",
      status: "in-progress",
      topics: ["GitHub Interface", "Pull Requests", "Issues", "Collaboration"],
    },
    {
      id: 3,
      title: "Advanced Git Techniques",
      description: "Dive deep into advanced Git features like rebasing, cherry-picking, and complex merge strategies.",
      progress: 0,
      totalLessons: 12,
      completedLessons: 0,
      duration: "6 hours",
      difficulty: "Advanced",
      status: "locked",
      topics: ["Rebasing", "Cherry-picking", "Advanced Merging", "Git Hooks"],
    },
    {
      id: 4,
      title: "Git Workflows & Best Practices",
      description: "Learn industry-standard Git workflows and best practices for team collaboration.",
      progress: 0,
      totalLessons: 9,
      completedLessons: 0,
      duration: "4 hours",
      difficulty: "Intermediate",
      status: "locked",
      topics: ["GitFlow", "Feature Branches", "Code Review", "Release Management"],
    },
  ]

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
                  <BookOpen className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-poppins font-semibold text-foreground">All Modules</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-poppins font-bold text-foreground mb-2">Learning Modules</h1>
          <p className="text-muted-foreground text-lg">Master Git and GitHub through our structured learning path</p>
        </div>

        {/* Modules Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {modules.map((module) => (
            <Card
              key={module.id}
              className="border-border/50 bg-card/80 backdrop-blur-sm hover:bg-card/90 transition-all duration-200 hover:shadow-lg"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <CardTitle className="text-xl font-poppins font-semibold text-foreground mb-2">
                      {module.title}
                    </CardTitle>
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="outline" className="text-xs">
                        {module.difficulty}
                      </Badge>
                      <Badge
                        variant={
                          module.status === "in-progress"
                            ? "default"
                            : module.status === "locked"
                              ? "secondary"
                              : "default"
                        }
                        className="text-xs"
                      >
                        {module.status === "in-progress"
                          ? "In Progress"
                          : module.status === "locked"
                            ? "Locked"
                            : "Available"}
                      </Badge>
                    </div>
                  </div>
                  {module.status === "in-progress" && module.progress === 100 && (
                    <CheckCircle className="w-6 h-6 text-green-500" />
                  )}
                </div>
                <CardDescription className="text-base leading-relaxed">{module.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Progress */}
                {module.status !== "locked" && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium text-foreground">{module.progress}%</span>
                    </div>
                    <Progress value={module.progress} className="h-2" />
                  </div>
                )}

                {/* Module Stats */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-4 h-4" />
                    {module.completedLessons}/{module.totalLessons} lessons
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {module.duration}
                  </span>
                </div>

                {/* Topics */}
                <div>
                  <p className="text-sm font-medium text-foreground mb-2">What you'll learn:</p>
                  <div className="flex flex-wrap gap-2">
                    {module.topics.map((topic, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <div className="pt-2">
                  {module.status === "locked" ? (
                    <Button disabled className="w-full bg-transparent" variant="outline">
                      <Lock className="w-4 h-4 mr-2" />
                      Complete previous modules to unlock
                    </Button>
                  ) : (
                    <Link href={`/modules/${module.id}`} className="block">
                      <Button className="w-full">
                        <Play className="w-4 h-4 mr-2" />
                        {module.progress > 0 ? "Continue Learning" : "Start Module"}
                      </Button>
                    </Link>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
