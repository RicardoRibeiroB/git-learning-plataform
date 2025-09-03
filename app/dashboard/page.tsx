import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { BookOpen, Play, CheckCircle, Clock, Users, Award, ArrowRight, Target, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const modules = [
    {
      id: 1,
      title: "Git Fundamentals",
      description: "Learn the basics of version control",
      progress: 85,
      totalLessons: 8,
      completedLessons: 7,
      status: "in-progress",
      estimatedTime: "2h left",
    },
    {
      id: 2,
      title: "GitHub Essentials",
      description: "Master GitHub workflows and collaboration",
      progress: 45,
      totalLessons: 10,
      completedLessons: 4,
      status: "in-progress",
      estimatedTime: "4h left",
    },
    {
      id: 3,
      title: "Advanced Git",
      description: "Advanced techniques and best practices",
      progress: 0,
      totalLessons: 12,
      completedLessons: 0,
      status: "locked",
      estimatedTime: "6h total",
    },
  ]

  const recentActivity = [
    { type: "completed", title: "Git Branching Quiz", time: "2 hours ago" },
    { type: "started", title: "Merge Conflicts Lesson", time: "1 day ago" },
    { type: "achievement", title: "First Commit Badge", time: "2 days ago" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-primary/10">
      {/* Navigation */}
      <nav className="border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-poppins font-semibold text-foreground">GitLearn</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/forum">
                <Button variant="ghost" size="sm">
                  <Users className="w-4 h-4 mr-2" />
                  Forum
                </Button>
              </Link>
              <Avatar className="w-8 h-8">
                <AvatarImage src="/placeholder.svg?height=32&width=32" />
                <AvatarFallback className="bg-primary/10 text-primary font-medium">JD</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-poppins font-bold text-foreground mb-2">Welcome back, John!</h1>
          <p className="text-muted-foreground text-lg">
            Ready to continue your Git journey? You're making great progress!
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Progress Overview */}
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-poppins">
                  <Target className="w-5 h-5 text-primary" />
                  Your Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1">65%</div>
                    <div className="text-sm text-muted-foreground">Overall Progress</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1">11</div>
                    <div className="text-sm text-muted-foreground">Lessons Completed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1">3</div>
                    <div className="text-sm text-muted-foreground">Badges Earned</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Enrolled Modules */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-poppins font-semibold text-foreground">Your Modules</h2>
                <Link href="/modules">
                  <Button variant="outline" size="sm">
                    View All
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>

              <div className="space-y-4">
                {modules.map((module) => (
                  <Card
                    key={module.id}
                    className="border-border/50 bg-card/80 backdrop-blur-sm hover:bg-card/90 transition-colors"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-poppins font-semibold text-foreground">{module.title}</h3>
                            <Badge
                              variant={module.status === "in-progress" ? "default" : "secondary"}
                              className="text-xs"
                            >
                              {module.status === "in-progress"
                                ? "In Progress"
                                : module.status === "locked"
                                  ? "Locked"
                                  : "Completed"}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground mb-3">{module.description}</p>

                          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                            <span className="flex items-center gap-1">
                              <BookOpen className="w-4 h-4" />
                              {module.completedLessons}/{module.totalLessons} lessons
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {module.estimatedTime}
                            </span>
                          </div>

                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Progress</span>
                              <span className="font-medium text-foreground">{module.progress}%</span>
                            </div>
                            <Progress value={module.progress} className="h-2" />
                          </div>
                        </div>

                        <div className="ml-6">
                          {module.status === "locked" ? (
                            <Button disabled size="sm" variant="outline">
                              Locked
                            </Button>
                          ) : (
                            <Link href={`/modules/${module.id}`}>
                              <Button size="sm">
                                <Play className="w-4 h-4 mr-2" />
                                Continue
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

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg font-poppins">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/quiz">
                  <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Take a Quiz
                  </Button>
                </Link>
                <Link href="/forum">
                  <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
                    <Users className="w-4 h-4 mr-2" />
                    Join Discussion
                  </Button>
                </Link>
                <Link href="/certificates">
                  <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
                    <Award className="w-4 h-4 mr-2" />
                    View Certificates
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg font-poppins flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        activity.type === "completed"
                          ? "bg-green-500"
                          : activity.type === "started"
                            ? "bg-blue-500"
                            : "bg-yellow-500"
                      }`}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{activity.title}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg font-poppins flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  Latest Badge
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CheckCircle className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="font-medium text-foreground mb-1">First Commit</h4>
                  <p className="text-xs text-muted-foreground">Completed your first Git commit</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
